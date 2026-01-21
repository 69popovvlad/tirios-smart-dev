# @tirios/chain

Hardhat project (contracts + TypeScript API wrapper) for the Tirios platform.

- Solidity contracts live in `contracts/`
- Ignition modules (if used) live in `ignition/`
- TypeScript on-chain API wrapper lives in `api/`

## Requirements

- Node.js 18+
- Test ETH on Arbitrum Sepolia for deployments

## Setup

From the **monorepo root**:

```bash
npm install
npm run env
```

## Build API (TypeScript)

From the **monorepo root**:

```bash
npm run chain:build:api
```

## Test

From the **monorepo root**:

```bash
npm run chain:test
```

## Generate wallet

From the **monorepo root**:

```bash
npm run chain:gen-wal
```

This prints a new address/private key. Never commit or share the private key.

## Deploy to Arbitrum Sepolia

1. Make sure `packages/chain/.env` exists:

```bash
npm run env
```

2. Put the required variables in `packages/chain/.env`:

```env
SEPOLIA_RPC_URL=https://sepolia-rollup.arbitrum.io/rpc
SEPOLIA_PRIVATE_KEY=0x...
```

3. Deploy:

```bash
npm run chain:deploy:sepolia
```

The script prints the deployed contract address.
