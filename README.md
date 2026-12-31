# AutoTechBook

It is web app for automobile community. You can find section with materials that you can download or add new material for community, forum and profile.

## Stack
Frontend: Vite, React 19, React Router, Redux Toolkit, React Hook Form + Zod, SCSS.
Backend: Node.js, Express 5, Prisma 7, PostgreSQL, JWT (httpOnly cookies), Multer

## Requires
npm, Node.js, PostgreSQL 15+,

## Install 

```bash
npm install
```

## Prisma install

```bash
   npm run db:migrate
   npm run db:generate
   npm run db:seed
```

## Env Example
```
DATABASE_URL="postgresql://<login>:<password>@localhost:5432/auto_library?schema=public"
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_ACCESS_SECRET=your_token
UPLOAD_DIR=uploads
```

## Run 
```bash
npm run dev:server   # API on http://localhost:3000
npm run dev          # client on http://localhost:5173
```

## Scripts
 
| Command               | Description                   |
|-----------------------|-------------------------------|
| `npm run dev`         | Start the client (Vite)       |
| `npm run server`      | Start the API (nodemon)       |
| `npm run build`       | Production build              |
| `npm run lint`        | ESLint                        |
| `npm run db:migrate`  | Create/apply migrations       |
| `npm run db:generate` | Generate Prisma Client        |
| `npm run db:studio`   | Prisma Studio                 |

## Structure
 
```text
auto-library/
├── prisma/           # schema, migrations, seed
├── generated/        # generated Prisma Client
├── server/
│   ├── controllers/  # request handlers
│   ├── database/     # Prisma Client, section data
│   ├── middleware/   # auth, rate limiting, uploads, errors
│   ├── routes/       # API routes
│   ├── utils/        # cookies, passwords, tokens, files
│   └── validation/   # Zod schemas
├── src/
│   ├── api/          # API requests
│   ├── components/   # components, each with its own .scss
│   ├── pages/        # pages built from components, no own styles
│   ├── store/        # Redux
│   ├── styles/       # variables, mixins, themes, layout
│   └── utils/        # helpers (dates, file saving)
└── uploads/          # uploaded files (not tracked by Git)
```

## API

| Method | Path                                    | Access        |
|--------|-----------------------------------------|---------------|
| POST   | `/api/auth/register`, `/api/auth/login` | Public        |
| POST   | `/api/auth/refresh`, `/api/auth/logout` | Public        |
| GET    | `/api/auth/profile`                     | Authenticated |
| PATCH  | `/api/auth/profile`                     | Authenticated |
| PATCH  | `/api/auth/avatar`                      | Authenticated |
| GET    | `/api/avatars/:fileName`                | Public        |
| GET    | `/api/forum`, `/api/forum/:topicId`     | Public        |
| GET    | `/api/forum/attachments/:attachmentId`  | Public        |
| POST   | `/api/forum`                            | Authenticated |
| POST   | `/api/forum/:topicId/replies`           | Authenticated |
| GET    | `/api/materials?sectionId=...`          | Public        |
| GET    | `/api/materials/counts`                 | Public        |
| GET    | `/api/materials/:materialId/download`   | Authenticated |
| POST   | `/api/materials`                        | Authenticated |
| DELETE | `/api/materials/:materialId`            | Author only   |

## Pages
 
| Path                   | Page                         |
|------------------------|------------------------------|
| `/`                    | Home: sections and search    |
| `/sections/:sectionId` | Materials in a section       |
| `/forum`               | Topic list                   |
| `/forum/new`           | New topic (auth required)    |
| `/forum/:topicId`      | Topic and replies            |
| `/auth`                | Sign in / sign up            |
| `/profile`             | Profile (auth required)      |