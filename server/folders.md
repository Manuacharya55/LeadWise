# Folders

```
server/
├── src/
│   ├── db/
│   │   └── connect.js         # Mongoose connection
│   │
│   ├── modules/               # Feature-first: one folder per domain
│   │   └── user/
│   │       ├── user.model.js        # Mongoose schema + model
│   │       ├── user.repository.js   # DB queries only (CRUD)
│   │       ├── user.service.js      # Business logic & rules
│   │       ├── user.controller.js   # HTTP in/out (req, res)
│   │       └── user.schema.js       # Zod validation schemas
│   │
│   ├── routes/                # URL → controller wiring
│   │   └── user.routes.js
│   │
│   ├── services/              # Shared/cross-module services
│   │   └── (e.g. mailer, ai, storage)
│   │
│   ├── utils/                 # Framework-agnostic helpers
│   │   ├── ApiSuccess.js
│   │   ├── ApiError.js
│   │   ├── asyncHandler.js
│   │   └── globalError.js
│   │
│   └── index.js               # App entrypoint
│
├── .env
├── .env.example
├── .gitignore
├── agent.md
├── features.md
├── folders.md
└── package.json
```

## Layer flow

`Route → Controller → Service → Repository → Model`

Each layer only talks to the one directly below it.

| Layer      | Responsibility                  |
|------------|---------------------------------|
| Model      | Schema + DB shape               |
| Repository | DB queries (no logic)           |
| Service    | Business rules, orchestration   |
| Controller | HTTP req/res only               |
| Route      | URL → controller + middleware   |
| Utils      | Reusable helpers (no DB/HTTP)   |
| Services/  | Shared integrations (AI, email) |

