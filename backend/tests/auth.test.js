// Casos de prueba 1 al 14 del enunciado. Ejecutar con: npm test
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "clave-de-pruebas";
delete process.env.EMAIL_USER;
delete process.env.EMAIL_APP_PASSWORD;

const { default: conectarBD, desconectarBD } = await import("../src/config/database.js");
const { default: app } = await import("../src/app.js");
const { correosEnviados } = await import("../src/utils/enviarCorreo.js");
const { default: Usuario } = await import("../src/models/Usuario.js");

let mongo;

const datosValidos = {
  nombre: "Ana María",
  apellido: "Pérez Gómez",
  telefono: "0991234567",
  correo: "ana.perez@mail.com",
  password: "Segura#2026",
  confirmarPassword: "Segura#2026"
};

const registrar = (datos) => request(app).post("/api/auth/register").send(datos);
const login = (correo, password) => request(app).post("/api/auth/login").send({ correo, password });
const confirmar = (token) => request(app).post(`/api/auth/confirm/${token}`);
const tokenDe = (correo) => correosEnviados.findLast((c) => c.to === correo).token;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await conectarBD(mongo.getUri("mk_pruebas"));
  await Usuario.init();
});

after(async () => {
  await desconectarBD();
  await mongo.stop();
});

describe("Registro de usuarios", () => {
  test("1. Registro con datos válidos -> cuenta creada (pendiente, contraseña con hash)", async () => {
    const res = await registrar(datosValidos);
    assert.equal(res.status, 201);
    assert.equal(res.body.usuario.password, undefined);

    const usuario = await Usuario.findOne({ correo: datosValidos.correo }).select("+password +tokenConfirmacion");
    assert.equal(usuario.estado, "pendiente");
    assert.notEqual(usuario.password, datosValidos.password);
    assert.match(usuario.password, /^\$2[aby]\$10\$/);
    assert.notEqual(usuario.tokenConfirmacion, tokenDe(datosValidos.correo));
  });

  test("2. Registro con campos obligatorios vacíos -> rechazado", async () => {
    const res = await registrar({ ...datosValidos, correo: "otro@mail.com", nombre: "", apellido: "" });
    assert.equal(res.status, 400);
    const campos = res.body.errores.map((e) => e.campo);
    assert.ok(campos.includes("nombre") && campos.includes("apellido"));
  });

  test("3. Registro con correo duplicado -> rechazado", async () => {
    const res = await registrar({ ...datosValidos, correo: "ANA.PEREZ@mail.com" });
    assert.equal(res.status, 409);
    assert.equal(await Usuario.countDocuments({ correo: datosValidos.correo }), 1);
  });

  test("4. Registro con contraseña insegura -> rechazado", async () => {
    const res = await registrar({ ...datosValidos, correo: "debil@mail.com", password: "12345678", confirmarPassword: "12345678" });
    assert.equal(res.status, 400);
    assert.ok(res.body.errores.some((e) => e.campo === "password"));
  });

  test("5. Contraseñas que no coinciden -> rechazado", async () => {
    const res = await registrar({ ...datosValidos, correo: "nocoincide@mail.com", confirmarPassword: "Distinta#2026" });
    assert.equal(res.status, 400);
    assert.ok(res.body.errores.some((e) => e.campo === "confirmarPassword"));
  });
});

describe("Activación de cuenta", () => {
  test("6. Envío del correo de activación -> correo generado con el enlace", () => {
    const correo = correosEnviados.find((c) => c.to === datosValidos.correo);
    assert.ok(correo);
    assert.match(correo.subject, /Confirma tu cuenta/);
    assert.ok(correo.html.includes(`/confirm/${correo.token}`));
  });

  test("7. Inicio de sesión sin activar la cuenta -> acceso denegado", async () => {
    const res = await login(datosValidos.correo, datosValidos.password);
    assert.equal(res.status, 403);
    assert.equal(res.body.token, undefined);
  });

  test("8. Activación con token válido -> cuenta activada", async () => {
    const res = await confirmar(tokenDe(datosValidos.correo));
    assert.equal(res.status, 200);
    const usuario = await Usuario.findOne({ correo: datosValidos.correo });
    assert.equal(usuario.estado, "activo");
  });

  test("9. Activación con token inválido o expirado -> rechazada", async () => {
    const invalido = await confirmar("token-que-no-existe");
    assert.equal(invalido.status, 400);

    await registrar({ ...datosValidos, correo: "expirado@mail.com" });
    await Usuario.updateOne({ correo: "expirado@mail.com" }, { tokenConfirmacionExpira: new Date(Date.now() - 1000) });
    const expirado = await confirmar(tokenDe("expirado@mail.com"));
    assert.equal(expirado.status, 400);
    assert.match(expirado.body.mensaje, /expirado/);
  });

  test("10. Reutilización del token de activación -> rechazada", async () => {
    const res = await confirmar(tokenDe(datosValidos.correo));
    assert.equal(res.status, 400);
  });
});

describe("Inicio y cierre de sesión", () => {
  let jwt;

  test("11. Inicio de sesión con credenciales correctas -> acceso permitido", async () => {
    const res = await login(datosValidos.correo, datosValidos.password);
    assert.equal(res.status, 200);
    assert.ok(res.body.token);
    assert.equal(res.body.usuario.password, undefined);
    jwt = res.body.token;

    const perfil = await request(app).get("/api/auth/perfil").set("Authorization", `Bearer ${jwt}`);
    assert.equal(perfil.status, 200);
  });

  test("12. Inicio de sesión con credenciales incorrectas -> acceso denegado (mensaje genérico)", async () => {
    const claveMala = await login(datosValidos.correo, "Incorrecta#1");
    const correoMalo = await login("noexiste@mail.com", datosValidos.password);
    assert.equal(claveMala.status, 401);
    assert.equal(correoMalo.status, 401);
    assert.equal(claveMala.body.mensaje, correoMalo.body.mensaje);
  });

  test("13. Acceso a una ruta protegida sin autenticación -> acceso denegado", async () => {
    const sinToken = await request(app).get("/api/auth/perfil");
    const tokenFalso = await request(app).get("/api/auth/perfil").set("Authorization", "Bearer abc.def.ghi");
    assert.equal(sinToken.status, 401);
    assert.equal(tokenFalso.status, 401);
  });

  test("14. Cierre de sesión -> sesión finalizada y token invalidado", async () => {
    const res = await request(app).post("/api/auth/logout").set("Authorization", `Bearer ${jwt}`);
    assert.equal(res.status, 200);
    const despues = await request(app).get("/api/auth/perfil").set("Authorization", `Bearer ${jwt}`);
    assert.equal(despues.status, 401);
  });
});
