# Backend real de SPORTSTORE

Este backend implementa la capa de lógica y datos descrita en el documento del proyecto: Node.js + Express, API REST, MySQL, autenticación, roles, 2FA de demostración, productos, inventario, pedidos, cupones, reclamos y reportes.

## 1. Requisitos
- Node.js 20 o superior.
- MySQL 8 o superior (MySQL Workbench es opcional).

## 2. Crear la base de datos
```bash
cd backend
npm install
copy .env.example .env
npm run db:init
```
En macOS/Linux usa `cp .env.example .env`.

Si tu MySQL tiene contraseña, coloca `DB_PASSWORD` en `.env` antes de ejecutar `npm run db:init`.

## 3. Iniciar backend
```bash
npm run dev
```
API: `http://localhost:4000/api`
Health check: `http://localhost:4000/api/health`

Usuarios demo:
- Administrador: `admin@sport.com` / `123456`
- Cliente: `juan@email.com` / `123456`

El administrador requiere 2FA. En desarrollo, el backend devuelve el código temporal para mostrarlo en la pantalla. En producción debe sustituirse por correo, SMS, TOTP o Firebase Authentication.

## 4. Iniciar frontend
En otra terminal, desde la raíz del proyecto:
```bash
npm install
npm run dev
```
Vite redirige `/api` al backend local mediante el proxy configurado.

## Endpoints principales
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/verify-2fa`
- `GET /api/products`
- `POST/PUT/DELETE /api/products` (admin)
- `GET/POST /api/orders`
- `PATCH /api/orders/:id/status` (admin)
- `GET/POST /api/inventory/movements`
- `GET/POST/PUT/DELETE /api/coupons`
- `POST /api/claims`, `GET /api/claims/search`
- `GET /api/reports/dashboard` (admin)

## Seguridad implementada
- Contraseñas con bcrypt (12 rondas).
- JWT para sesión.
- Roles `admin`, `vendedor` y `cliente`.
- Segundo factor para administrador.
- Helmet, CORS, rate limiting y límites de payload.
- Transacciones MySQL para registrar pedido y descontar stock en una sola operación.
- Consultas parametrizadas con `mysql2`.

## Firebase
El Word menciona Firebase Authentication. El backend actual deja el flujo listo con autenticación segura propia (JWT + bcrypt + 2FA) para poder ejecutarse sin credenciales externas. Para usar Firebase Authentication real hace falta crear un proyecto Firebase y proporcionar sus credenciales; no se deben publicar esas claves en GitHub.
