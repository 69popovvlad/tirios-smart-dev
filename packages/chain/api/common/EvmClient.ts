import { Contract, Interface, type Provider, type Signer, getAddress } from "ethers";

/**
 * Thin wrapper to instantiate typed contracts using ethers v6.
 * Accepts either a Signer (for state-changing ops) or a Provider (for view ops).
 */
export abstract class EvmClient {
  protected readonly provider: Provider;
  protected readonly signer?: Signer;

  constructor(args: { provider: Provider; signer?: Signer }) {
    this.provider = args.provider;
    this.signer = args.signer;
  }

  protected getContract<T extends Contract = Contract>(
    address: string,
    abi: any
  ): T {
    const iface = new Interface(abi);
    const addr = getAddress(address); // checksum normalize
    // @ts-expect-error: we want ethers.Contract shape
    return new Contract(addr, iface, this.signer ?? this.provider);
  }
}
