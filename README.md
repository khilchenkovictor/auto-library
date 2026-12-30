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
DATABASE_URL="postgresql://<login>:<password>@localhost:5432/auto_library?schema=public"
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_ACCESS_SECRET=your_token

## Run 
```bash
npm run dev:server   # API on http://localhost:3000
npm run dev          # client on http://localhost:5173
```

## Structure

```text
auto-library/
├── prisma/            # schema, migrations, seed
├── server/
│   ├── controllers/   # request handlers
│   ├── database/     # Prisma Client, section data
│   ├── middleware/   # auth, rate limiting, file uploads, error handling
│   ├── routes/       # API routes
│   ├── utils/        # cookies, passwords, tokens, files
│   └── validation/   # Zod schemas
├── src/
│   ├── api/          # API requests to the server
│   ├── components/   # components (each with its own .scss file)
│   ├── pages/        # composition pages without their own styles
│   ├── store/        # Redux
│   └── styles/       # variables, mixins, themes, grid
└── uploads/          # uploaded files (not tracked by Git)
```

## API

| Method | Path                                          | Access            |
|--------|-----------------------------------------------|-------------------|
| POST   | `/api/auth/register`, `/api/auth/login`       | Public            |
| GET    | `/api/auth/profile`                           | Authenticated     |
| GET    | `/api/forum`, `/api/forum/:topicId`           | Public            |
| POST   | `/api/forum`, `/api/forum/:topicId/replies`   | Authenticated     |
| GET    | `/api/materials?sectionId=...`                | Public            |
| POST   | `/api/materials`                              | Authenticated     |
| GET    | `/api/materials/:materialId/download`         | Authenticated     |
| DELETE | `/api/materials/:materialId`                  | Author   |