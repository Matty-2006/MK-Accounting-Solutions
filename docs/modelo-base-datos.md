# Modelo de base de datos – Módulo de usuarios

Base de datos MongoDB `mk_accounting` con dos colecciones (definidas con Mongoose en `backend/src/models/`).

## Colección `usuarios`

| Campo | Tipo | Restricciones |
|---|---|---|
| `_id` | ObjectId | Clave primaria |
| `nombre` | String | Obligatorio, máx. 60 |
| `apellido` | String | Obligatorio, máx. 60 |
| `telefono` | String | Obligatorio, formato `09XXXXXXXX` |
| `correo` | String | Obligatorio, **único**, en minúsculas |
| `password` | String | Obligatorio. Solo se guarda el hash bcrypt (10 rondas) |
| `rol` | String | `administrador` o `contador` (por defecto `contador`) |
| `estado` | String | `pendiente` (por defecto) o `activo` |
| `tokenConfirmacion` | String | Hash SHA-256 del token de activación; se elimina al activar |
| `tokenConfirmacionExpira` | Date | Vencimiento del token (24 horas) |
| `confirmadoEn` | Date | Fecha de activación de la cuenta |
| `ultimoAcceso` | Date | Último inicio de sesión |
| `createdAt`, `updatedAt` | Date | Automáticos (timestamps) |

## Colección `tokens_revocados`

| Campo | Tipo | Restricciones |
|---|---|---|
| `_id` | ObjectId | Clave primaria |
| `jti` | String | Obligatorio, **único**. Identificador del JWT cerrado |
| `expiraEn` | Date | Obligatorio. Índice TTL: MongoDB borra el registro al vencer el JWT |
| `createdAt`, `updatedAt` | Date | Automáticos (timestamps) |

## Relación

Cada JWT se firma con el `_id` del usuario (`sub`) y un `jti` único. Al cerrar sesión, el `jti` se guarda en `tokens_revocados` y el token deja de ser aceptado aunque no haya vencido.
