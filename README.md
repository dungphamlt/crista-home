# Crista Home

Monorepo Turborepo với các ứng dụng:

- **web** - Next.js frontend (Vercel)
- **admin** - Next.js CMS (Vercel)
- **api** - NestJS backend (Railway)
- **types** - Shared TypeScript types

## Cài đặt

```bash
npm install
```

## Chạy development

```bash
# Chạy tất cả apps
npm run dev
```

Hoặc chạy từng app:

```bash
# Web (port 3000)
npm run dev --workspace=@crista-home/web

# Admin (port 3001)
npm run dev --workspace=@crista-home/admin

# API (port 3002)
npm run dev --workspace=@crista-home/api
```

## Build

```bash
npm run build
```

## Cấu trúc

```
crista-home/
├── apps/
│   ├── web/          ← Next.js frontend (Vercel)
│   ├── admin/        ← Next.js CMS (Vercel)
│   └── api/          ← NestJS backend (Railway)
├── packages/
│   └── types/        ← Shared TypeScript types
└── package.json      ← Turborepo
```
