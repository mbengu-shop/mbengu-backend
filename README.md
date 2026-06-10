# mbengu-backend

API REST para la tienda de moda y belleza **Mbengu**, desarrollada con Node.js, Express y MariaDB.

## Tecnologías

- **Node.js** + **Express** — Servidor y API REST
- **MariaDB** — Base de datos relacional
- **Docker** + **docker-compose** — Contenedorización
- **Jest** + **Supertest** — Tests unitarios e integración
- **GitHub Actions** — Integración continua (CI)

## Estructura del proyecto
mbengu-backend/
├── src/
│   ├── config/
│   │   └── db.js              # Conexión a MariaDB
│   ├── controllers/
│   │   ├── categorias.controller.js
│   │   ├── productos.controller.js
│   │   ├── marcas.controller.js
│   │   └── resenas.controller.js
│   └── routes/
│       ├── categorias.routes.js
│       ├── productos.routes.js
│       ├── marcas.routes.js
│       └── resenas.routes.js
│   └── app.js
├── tests/
│   ├── unit/
│   │   └── productos.logic.test.js
│   └── integration/
│       ├── categorias.test.js
│       └── productos.test.js
├── database/
│   └── mbengu_db.sql
├── Dockerfile
├── docker-compose.yml
├── index.js
└── package.json

##  Base de datos

4 entidades principales:

| Tabla | Descripción |
|---|---|
| `categorias` | Categorías de productos |
| `productos` | Catálogo de productos |
| `marcas` | Marcas de los productos |
| `resenas` | Reseñas de los clientes |

## Lógica de negocio

1. **Stock → Agotado**: Al crear o actualizar un producto con stock 0, el estado cambia automáticamente a `agotado`.
2. **Borrado controlado**: No se puede eliminar una categoría que tenga productos asociados.

## 🚀 Endpoints de la API

### Categorías
| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/categorias` | Obtener todas |
| GET | `/api/categorias/:id` | Obtener una |
| POST | `/api/categorias` | Crear |
| PUT | `/api/categorias/:id` | Actualizar |
| DELETE | `/api/categorias/:id` | Eliminar |

### Productos
| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/productos` | Obtener todos |
| GET | `/api/productos/:id` | Obtener uno |
| POST | `/api/productos` | Crear |
| PUT | `/api/productos/:id` | Actualizar |
| DELETE | `/api/productos/:id` | Eliminar |

### Marcas
| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/marcas` | Obtener todas |
| GET | `/api/marcas/:id` | Obtener una |
| POST | `/api/marcas` | Crear |
| PUT | `/api/marcas/:id` | Actualizar |
| DELETE | `/api/marcas/:id` | Eliminar |

### Reseñas
| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/resenas` | Obtener todas |
| GET | `/api/resenas/producto/:id` | Por producto |
| POST | `/api/resenas` | Crear |
| PUT | `/api/resenas/:id` | Actualizar |
| DELETE | `/api/resenas/:id` | Eliminar |

## Tests

```bash
npm test
```

14 tests — 3 suites:
- `tests/unit/productos.logic.test.js` — Tests unitarios de lógica de negocio
- `tests/integration/categorias.test.js` — Tests de integración de categorías
- `tests/integration/productos.test.js` — Tests de integración de productos

##  Docker

```bash
# Levantar backend + BD
docker-compose up

# Parar y borrar volúmenes
docker-compose down -v
```

El backend corre en `http://localhost:3001` y la BD en el puerto `3307`.

##  Variables de entorno

Crea un archivo `.env` en la raíz:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=mbengu_db
PORT=3000
```

## Git Flow

Este proyecto sigue la metodología **Git Flow**:
- `main` — Versión de producción
- `develop` — Rama de desarrollo
- `feature/*` — Nuevas funcionalidades
- `bugfix/*` — Correcciones de bugs

Cada funcionalidad nace de un **Issue**, se desarrolla en una rama `feature/` y se fusiona a `develop` mediante **Pull Request**.