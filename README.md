# aral.link

Acortador de URLs con TypeScript, Express 5 y Prisma + Turso.

## Tecnologías

| Capa                | Opción                   | Motivación                                                             |
| ------------------- | ------------------------ | ---------------------------------------------------------------------- |
| **Runtime**         | Node.js + TypeScript 5.9 | Tipado estricto, `verbatimModuleSyntax`, ESNext modules                |
| **Framework HTTP**  | Express 5.1              | Maduro, liviano, tipado con `@types/express`                           |
| **ORM**             | Prisma 6.19              | Type-safe queries, migraciones, ecosistema driver adapters             |
| **DB remota**       | Turso (libSQL)           | SQLite distribuida, compatible con Prisma via `@prisma/adapter-libsql` |
| **DB local**        | SQLite                   | Entorno de desarrollo sin conexión                                     |
| **Validación**      | Zod 4.4                  | Schemas en runtime + inferencia de tipos                               |
| **Package manager** | pnpm 11                  | Instalaciones rápidas, estrictas, node_modules no hoisted              |

## Arquitectura

```
server.ts (wiring DI manual)
  |
  ├── presentation/
  │   ├── routes/         → Define endpoints, delega al controller
  │   └── controllers/    → Recibe req/res, delega al service
  │
  ├── application/
  │   └── services/       → Lógica de negocio (reintentos, colisiones)
  │
  ├── domain/             → Contratos e interfaces (sin imports de infraestructura)
  │   ├── models/         → Tipos de dominio (UrlObject), interfaces (IDataBaseClient)
  │   └── errors/         → Clases de error personalizadas
  │
  └── infrastructure/
      ├── adapters/       → PrismaAdapter mapea dominio ↔ Prisma
      └── prisma/         → Cliente Prisma, helpers de error (isUniqueConstraintError)
```

### Principios

- **Layered architecture**: cada capa solo conoce a la inmediatamente inferior.
- **Dependency injection manual**: las dependencias se construyen en `server.ts` y se inyectan por constructor. Sin contenedores mágicos.
- **Adapter pattern**: `IDataBaseClient` es el contrato. `PrismaAdapter` lo implementa. Si cambias de ORM, solo cambias el adapter.
- **Mapper**: el adapter traduce entre tipos de dominio (`UrlObject`) y tipos de Prisma (`prisma.url.create`), evitando contaminar el dominio con detalles de infraestructura.
- **`unknown` first**: los errores se capturan como `unknown` y se verifican con helpers tipados (`isUniqueConstraintError`), no se asume su forma.

### Flujo de una petición

```
POST /url/short { url: "https://..." }

routes/ (parsea req)
  → controller/ (llama al service)
    → service/ (genera código, reintenta en colisión)
      → repository/ (aplica contrato domain)
        → infrastructure/adapter (mapea a Prisma)
          → PrismaClient (persiste en Turso/local)
```

## Estructura del proyecto

```
├── prisma/
│   ├── schema.prisma       → Modelo de datos (Url, User)
│   ├── migrations/         → Historial de migraciones (trackeado)
│   ├── generated/          → Prisma Client autogenerado (ignorado)
│   └── local_DB/           → Base SQLite local (ignorada)
│
├── src/
│   ├── controllers/
│   │   └── shortUrl.ts     → Controlador, implementa ShortUrlControllerDto
│   ├── services/
│   │   └── shortUrl.ts     → Lógica de negocio con retry en colisiones
│   ├── repositories/
│   │   └── shortUrl.ts     → Implementación del repositorio domain
│   ├── infrastructure/
│   │   └── prisma.ts       → PrismaAdapter + helpers de error
│   ├── models/
│   │   └── shortUrl.ts     → Tipos de dominio y contratos (IDataBaseClient, DTOs)
│   ├── errors/
│   │   └── urlError.ts     → UrlError custom
│   ├── utils/
│   │   └── valitators.ts   → Schemas Zod (urlSchema, urlCustomCodeSchema)
│   ├── routes/
│   │   └── shortUrl.ts     → Router con DI, endpoints POST /short y GET /:shortUrl
│   └── server.ts           → Entry point, wiring de dependencias
│
├── package.json
├── tsconfig.json
├── pnpm-lock.yaml
└── .env                    → TURSO_DB_URL, TURSO_AUTH_TOKEN, DATABASE_URL
```

## Decisiones técnicas

### ¿Por qué pnpm en vez de npm?

pnpm genera un `node_modules` estricto (no hoisted), lo que fuerza a declarar todas las dependencias explícitamente y evita accesos accidentales a paquetes no listados en `package.json`.

### ¿Por qué Prisma con driver adapter en vez de Prisma Accelerate?

Turso ofrece libSQL como servicio serverless. El adapter `@prisma/adapter-libsql` permite que Prisma Client se conecte directamente a Turso sin necesidad de un proxy como Prisma Accelerate.

### ¿Por qué separar `IDataBaseClient` y `PrismaAdapter`?

`IDataBaseClient` define operaciones de base de datos en términos del dominio (`UrlObject`). `PrismaAdapter` implementa ese contrato, mapeando nombres de campos (`idUrl ↔ id`, `idUser ↔ userId`) y tipos (`null ↔ undefined`). Si mañana migras a Drizzle o SQLite directo, solo cambias el adapter.

### ¿Por qué reintentos en el service y no en el repository?

La lógica de "generar código único, reintentar en colisión" es regla de negocio, no de persistencia. El repository solo ejecuta queries. El service orquesta: valida con Zod, genera el código, llama al repository, y si hay `P2002` (unique constraint violation), reintenta con otro código.

### ¿Por qué `@unique` en `shortUrl` y `customCode`?

- `shortUrl @unique`: garantiza que cada código corto sea único sin tener que hacer un `find` antes del `create` (race condition).
- `customCode @unique`: si el usuario elige un código personalizado, no puede estar repetido.

## Comandos

```bash
# Desarrollo
pnpm dev                          # Inicia el servidor con node --loader ts ...

# Prisma
pnpm prisma:migrate <nombre>      # Crea migración + genera client

# Turso
pnpm turso:shell                  # Consola interactiva de Turso
```

## Licencia

MIT
