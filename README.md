# SPORTSTORE FINAL

Sistema web de venta de zapatillas con **frontend React + Vite** y **backend Node.js + Express + MySQL**.

## Estructura

- `src/`: frontend, páginas, componentes y contextos React.
- `backend/`: API REST, controladores, DAO, seguridad y conexión MySQL.
- `backend/database/schema.sql`: estructura de la base de datos.
- `public/assets/`: logos, banners, productos y QR.

## Ejecutar el frontend

```bash
npm install
npm run dev
```

## Ejecutar el backend

Lee primero `backend/README_BACKEND.md`. Resumen:

```bash
cd backend
npm install
copy .env.example .env
npm run db:init
npm run dev
```

Luego abre el frontend en otra terminal. Vite envía automáticamente `/api` a `http://localhost:4000`.

## Usuarios demo

- Administrador: `admin@sport.com` / `123456`
- Cliente: `juan@email.com` / `123456`

El administrador usa autenticación en dos pasos. En modo desarrollo el código temporal es generado por el backend y se muestra en la pantalla para fines académicos.

## Funcionalidades del backend

- Registro e inicio de sesión.
- Contraseñas cifradas con bcrypt.
- JWT y control de roles.
- 2FA para administrador.
- CRUD de productos.
- Inventario y movimientos.
- Pedidos con descuento automático de stock mediante transacción MySQL.
- Cupones.
- Reclamos, cambios y devoluciones.
- Reporte administrativo.
- Integración opcional con Firebase Authentication si se configuran credenciales.

## Métodos de pago

Yape y Plin continúan siendo una **simulación académica**. El backend registra el método y código de operación, pero no valida depósitos reales contra Yape o Plin.
