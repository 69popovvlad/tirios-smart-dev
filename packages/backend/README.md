# @tirios/backend

TypeScript backend (HTTP + interactive CLI) for interacting with the Tirios smart contract on **Arbitrum Sepolia**.

## Requirements

- Node.js 18+
- A deployed Tirios contract on Arbitrum Sepolia
- (Optional) A private key with test ETH on Arbitrum Sepolia for write operations

## Setup

From the **monorepo root**:

```bash
npm install
npm run env
```

This will create `.env` files for both `backend` and `chain` packages (from their `.env.example` templates).

## Run (dev)

From the **monorepo root**:

```bash
npm run backend:dev
```

* HTTP server: `http://localhost:3001`
* CLI menu will appear in the same terminal

## Environment variables

`packages/backend/.env`:

```env
PORT=3001
ARBITRUM_SEPOLIA_RPC_URL=https://sepolia-rollup.arbitrum.io/rpc
CONTRACT_ADDRESS=0x...
PRIVATE_KEY=... # optional (required for writes)
```

## HTTP API

* `GET /health`
* `GET /api/property/:id`
* `POST /api/property/register`  (requires `PRIVATE_KEY`)
* `PUT /api/property/:id/active` (requires `PRIVATE_KEY`)
