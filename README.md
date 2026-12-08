# Gustavo Nobre — Portfolio

Full-stack personal platform: public portfolio (pt-BR / en), private admin workspace, technical knowledge base and resume builder.

> **Status:** in early development. This README only describes what is already implemented.

## Planned stack

- Frontend: React, Vite, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript, MongoDB
- Monorepo managed with npm workspaces

## Requirements

- Node.js 24+
- Git

## Local development

```powershell
npm install
Copy-Item apps\api\.env.example apps\api\.env   # then fill in MONGODB_URI
npm run admin:create                           # create the admin account or reset its password
npm run dev:api                                # http://127.0.0.1:4000
npm run dev:web                                # http://localhost:5174 (admin panel at /admin)
npm run test:api                               # uses an in-memory MongoDB
```

## Documentation

- [Architectural decisions](docs/decisions.md)
- [Security](docs/security.md)
