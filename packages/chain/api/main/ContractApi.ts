import { EvmClient } from "../common/EvmClient.js";
import { ContractTransactionResponse } from "ethers";
import { CONTRACT_ABI } from "../types/abis/contract.js";

/**
 * Backend API for Property Registry smart contract.
 * Read methods can work with provider-only,
 * write methods require signer.
 */
export class ContractApi extends EvmClient {
  constructor(
    private readonly address: string,
    deps: ConstructorParameters<typeof EvmClient>[0]
  ) {
    super(deps);
  }

  private c() {
    return this.getContract(this.address, CONTRACT_ABI);
  }

  /** Register a new property with price */
  registerProperty(
    propertyId: bigint,
    price: bigint
  ): Promise<ContractTransactionResponse> {
    return this.c().registerProperty(propertyId, price);
  }

  /** Read property data */
  async getProperty(
    propertyId: bigint
  ): Promise<{ price: bigint; active: boolean }> {
    const [price, active] = await this.c().getProperty(propertyId);
    return { price, active };
  }

  /** Activate / deactivate property */
  setPropertyActive(
    propertyId: bigint,
    active: boolean
  ): Promise<ContractTransactionResponse> {
    return this.c().setPropertyActive(propertyId, active);
  }
}
