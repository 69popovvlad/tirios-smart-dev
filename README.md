# Tirios Monorepo

Monorepo containing:

- `packages/chain` — Hardhat project (contracts + TS on-chain API wrapper)
- `packages/backend` — TypeScript backend (HTTP + CLI) that uses `@tirios/chain`

## Requirements

- Node.js 18+
- npm workspaces enabled (comes with npm 7+)

## Install

From the repo root:

```bash
npm install
```

With npm workspaces, dependencies are typically installed into the **root** `node_modules` (hoisted). This is expected.

## Initialize environment files

Create `.env` files for both packages:

```bash
npm run env
```

This copies:

* `packages/backend/.env.example` → `packages/backend/.env`
* `packages/chain/.env.example` → `packages/chain/.env`

## Run backend (dev)

```bash
npm run backend:dev
```

## Chain commands

```bash
npm run chain:test
npm run chain:build:api
npm run chain:deploy:sepolia
npm run chain:gen-wal
```
