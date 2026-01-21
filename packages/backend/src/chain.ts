import { JsonRpcProvider, Wallet } from "ethers";
import { ContractApi } from "@tirios/chain/api/main/ContractApi.js";
import { env } from "./env";

export type ChainCtx = {
  provider: JsonRpcProvider;
  apiRead: ContractApi;
  apiWrite?: ContractApi;
};

export function createChain(): ChainCtx {
  const provider = new JsonRpcProvider(env.ARBITRUM_SEPOLIA_RPC_URL);

  const apiRead = new ContractApi(env.CONTRACT_ADDRESS, { provider });

  if (!env.PRIVATE_KEY) {
    return { provider, apiRead };
  }

  const wallet = new Wallet(env.PRIVATE_KEY, provider);
  const apiWrite = new ContractApi(env.CONTRACT_ADDRESS, {
    provider,
    signer: wallet,
  });

  return { provider, apiRead, apiWrite };
}
