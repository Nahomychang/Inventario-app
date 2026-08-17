# Inventario de Equipos de Cómputo

Sistema CRUD para la gestión del inventario de equipos de un laboratorio
(laptops, monitores, teclados, etc.). Permite crear, listar, actualizar y
eliminar equipos, cada uno con nombre, marca, tipo, número de serie, estado,
ubicación, fecha de adquisición y observaciones.

## Stack técnico

| Capa       | Tecnología                                              |
|------------|-----------------------------------------------------------|
| Backend    | Node.js + Express + TypeScript (estricto) + TypeORM       |
| Base de datos | PostgreSQL 16                                           |
| API Docs   | Swagger / OpenAPI 3.0 (`swagger-ui-express`)               |
| Frontend   | React + Vite + TypeScript + TailwindCSS + Axios            |
| Contenedores | Docker + Docker Compose                                  |

## Estructura del repositorio

```
.
├── backend/          # API REST (Express + TypeORM + PostgreSQL)
│   ├── src/
│   │   ├── entities/       # Entidad Equipment
│   │   ├── dto/             # DTOs de validacion (class-validator)
│   │   ├── controllers/     # Logica de cada endpoint
│   │   ├── routes/          # Definicion de rutas
│   │   ├── middlewares/     # Validacion y manejo de errores
│   │   ├── openapi.yaml     # Especificacion Swagger
│   │   ├── app.ts / server.ts
│   ├── Dockerfile
│   └── .env.example
├── frontend/         # SPA React (Vite + TypeScript + Tailwind)
│   ├── src/
│   │   ├── api/             # Cliente Axios
│   │   ├── components/      # EquipmentForm, EquipmentTable
│   │   ├── types/           # Interfaces/Enums TypeScript
│   │   └── App.tsx
│   ├── Dockerfile
│   └── .env.example
├── docker-compose.yml
├── .env.example       # Variables usadas por docker-compose
└── README.md
```

## Documentación de la API (Swagger)

Una vez levantado el proyecto, la documentación interactiva está disponible en:

```
http://localhost:3000/api/docs
```

Desde ahí puedes probar directamente los endpoints (`GET`, `POST`, `PUT`,
`DELETE`) del recurso `/api/equipments`.

Endpoint de salud (para verificar que el backend está vivo):

```
http://localhost:3000/health
```

## Cómo ejecutar el proyecto con Docker (paso a paso)

### Requisitos previos
- Tener instalado **Docker** y **Docker Compose** (`docker --version`,
  `docker compose version`).
- Puertos libres en tu máquina: `3000` (backend), `5173` (frontend) y
  `5432` (PostgreSQL).

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd <NOMBRE_DEL_REPOSITORIO>
   ```

2. **Configurar las variables de entorno**

   Copia el archivo de ejemplo de la raíz a `.env` (usado por
   `docker-compose.yml`):
   ```bash
   cp .env.example .env
   ```
   Los valores por defecto ya funcionan para un entorno local, no es
   obligatorio modificarlos.

   *(Opcional, solo si vas a correr backend o frontend fuera de Docker)*:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

3. **Levantar todos los servicios**
   ```bash
   docker compose up --build
   ```
   Esto construye y levanta 3 contenedores:
   - `inventory_db` → PostgreSQL en el puerto `5432`
   - `inventory_backend` → API REST en el puerto `3000`
   - `inventory_frontend` → interfaz web en el puerto `5173`

   El backend espera automáticamente a que la base de datos esté saludable
   (`healthcheck`) antes de iniciar, y crea las tablas necesarias en el
   primer arranque (TypeORM `synchronize: true`, pensado para este entorno
   de prueba/demo).

4. **Acceder a la aplicación**
   - Frontend (interfaz de usuario): http://localhost:5173
   - API REST: http://localhost:3000/api/equipments
   - Documentación Swagger: http://localhost:3000/api/docs

5. **Detener los servicios**
   ```bash
   docker compose down
   ```
   Para borrar también los datos de PostgreSQL (empezar desde cero):
   ```bash
   docker compose down -v
   ```

## Variables de entorno

### Raíz (`.env`, usado por `docker-compose.yml`)

| Variable       | Descripción                              | Valor por defecto              |
|----------------|-------------------------------------------|---------------------------------|
| `DB_USER`      | Usuario de PostgreSQL                     | `postgres`                      |
| `DB_PASSWORD`  | Contraseña de PostgreSQL                  | `postgres`                      |
| `DB_NAME`      | Nombre de la base de datos                | `inventory_db`                  |
| `VITE_API_URL` | URL de la API que consume el frontend     | `http://localhost:3000/api`     |

### `backend/.env` (solo si corres el backend fuera de Docker)

| Variable      | Descripción                  | Valor por defecto |
|---------------|-------------------------------|--------------------|
| `PORT`        | Puerto del servidor Express   | `3000`             |
| `DB_HOST`     | Host de PostgreSQL            | `localhost`        |
| `DB_PORT`     | Puerto de PostgreSQL          | `5432`             |
| `DB_USER`     | Usuario de PostgreSQL         | `postgres`         |
| `DB_PASSWORD` | Contraseña de PostgreSQL      | `postgres`         |
| `DB_NAME`     | Nombre de la base de datos    | `inventory_db`     |

### `frontend/.env` (solo si corres el frontend fuera de Docker)

| Variable       | Descripción                     | Valor por defecto              |
|----------------|-----------------------------------|---------------------------------|
| `VITE_API_URL` | URL base de la API del backend    | `http://localhost:3000/api`     |

## Ejecutar en modo desarrollo (sin Docker)

Requiere Node.js 20+ y una instancia de PostgreSQL corriendo localmente.

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run dev        # http://localhost:3000

# Frontend (en otra terminal)
cd frontend
cp .env.example .env
npm install
npm run dev         # http://localhost:5173
```

## Endpoints principales

| Método | Ruta                  | Descripción                        |
|--------|------------------------|--------------------------------------|
| GET    | `/api/equipments`      | Lista todos los equipos              |
| GET    | `/api/equipments/:id`  | Obtiene un equipo por id             |
| POST   | `/api/equipments`      | Crea un nuevo equipo                 |
| PUT    | `/api/equipments/:id`  | Actualiza un equipo existente        |
| DELETE | `/api/equipments/:id`  | Elimina un equipo                    |

## Modelo de datos (Equipment)

| Campo              | Tipo                                                                 | Obligatorio |
|--------------------|-----------------------------------------------------------------------|-------------|
| `id`               | UUID (autogenerado)                                                   | -           |
| `nombre`           | string                                                                 | Sí          |
| `marca`            | string                                                                 | Sí          |
| `tipo`             | enum: Laptop, Desktop, Monitor, Teclado, Mouse, Impresora, Proyector, Otro | Sí      |
| `numeroSerie`      | string (único)                                                         | Sí          |
| `estado`           | enum: Operativo, En Mantenimiento, Fuera de Servicio, Dado de Baja     | No (default: Operativo) |
| `ubicacion`        | string                                                                 | No          |
| `fechaAdquisicion` | date                                                                   | No          |
| `observaciones`    | string                                                                 | No          |
