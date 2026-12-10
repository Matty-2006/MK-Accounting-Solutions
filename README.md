# MK Accounting Solutions

Sistema web de contabilidad básica para pequeños negocios.
Proyecto integrador de **Desarrollo de Aplicaciones Web** – ESFOT, EPN (2026-B).

**Integrantes:** Mateo Josué Rodríguez Quevedo y Kevin Alfredo Mendoza Murillo.

Esta entrega incluye el **módulo de usuarios**: registro, activación de la cuenta por correo, inicio y cierre de sesión, y un dashboard protegido.

## ¿Qué necesito?

- [Node.js](https://nodejs.org) 22 o superior
- [MongoDB](https://www.mongodb.com/try/download/community) instalado (o una base en MongoDB Atlas)
- Una cuenta de Gmail con [contraseña de aplicación](https://myaccount.google.com/apppasswords) (para enviar los correos)

## 1. Instalar

```bash
cd backend
npm install

cd ../frontend
npm install
```

## 2. Configurar

En `backend/`, copia `.env.example` como `.env` y completa:

| Variable | Qué poner |
|---|---|
| `MONGO_URI` | `mongodb://127.0.0.1:27017/mk_accounting` (MongoDB local) |
| `JWT_SECRET` | Una clave larga. Genérala con `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `EMAIL_USER` | Tu correo de Gmail |
| `EMAIL_APP_PASSWORD` | La contraseña de aplicación de Gmail (16 letras, sin espacios) |

En `frontend/`, copia `.env.example` como `.env` (no hay que cambiar nada).

> Si dejas vacío `EMAIL_APP_PASSWORD`, el enlace de activación aparece en la consola del backend.
> El archivo `.env` **no se sube** a GitHub.

## 3. Ejecutar

Abre dos terminales:

```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

| Qué | Dirección |
|---|---|
| Aplicación | http://localhost:5173 |
| API | http://localhost:3000/api |
| Documentación (Swagger) | http://localhost:3000/api/docs |

## 4. Probar

```bash
cd backend
npm test
```

Ejecuta los 14 casos de prueba del módulo. También hay una colección de Postman en `docs/`.

## Tecnologías

**Backend:** Node.js, Express, MongoDB (Mongoose), bcryptjs, JWT, Nodemailer, Zod.
**Frontend:** React (Vite), React Router, Zustand, React Hook Form, Zod, Axios.
