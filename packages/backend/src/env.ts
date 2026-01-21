import "dotenv/config";

export type Env = {
  PORT: number;
  ARBITRUM_SEPOLIA_RPC_URL: string;
  CONTRACT_ADDRESS: string;
  PRIVATE_KEY?: string;
};

function required(name: string): string {
  const v = process.env[name];
  if (!v || !v.trim()) throw new Error(`Missing env var: ${name}`);
  return v.trim();
}

export const env: Env = {
  PORT: Number(process.env.PORT ?? "3001"),
  ARBITRUM_SEPOLIA_RPC_URL: required("ARBITRUM_SEPOLIA_RPC_URL"),
  CONTRACT_ADDRESS: required("CONTRACT_ADDRESS"),
  PRIVATE_KEY: process.env.PRIVATE_KEY?.trim() || undefined,
};
