import { ChainCtx } from "../chain";

export class WriteDisabledError extends Error {
    constructor(message = "Write disabled: set PRIVATE_KEY") {
        super(message);
        this.name = "WriteDisabledError";
    }
}

function requireWrite(chain: ChainCtx) {
    if (!chain.apiWrite) throw new WriteDisabledError();
    return chain.apiWrite;
}

export async function health(chain: ChainCtx) {
    const net = await chain.provider.getNetwork();
    return {
        status: "ok",
        chainId: net.chainId,
        contract: (chain.apiRead as any).address ?? "unknown",
        hasSigner: Boolean(chain.apiWrite),
        timestamp: new Date().toISOString(),
    };
}

export async function getProperty(chain: ChainCtx, id: bigint) {
    const p = await chain.apiRead.getProperty(id);
    return { success: true, id, ...p };
}

export async function registerProperty(chain: ChainCtx, propertyId: bigint, price: bigint) {
    const apiWrite = requireWrite(chain);
    const tx = await apiWrite.registerProperty(propertyId, price);
    const r = await tx.wait();
    return {
        success: true,
        txHash: r?.hash ?? tx.hash,
        blockNumber: r?.blockNumber,
    };
}

export async function setPropertyActive(chain: ChainCtx, id: bigint, active: boolean) {
    const apiWrite = requireWrite(chain);
    const tx = await apiWrite.setPropertyActive(id, active);
    const r = await tx.wait();
    return {
        success: true,
        txHash: r?.hash ?? tx.hash,
        blockNumber: r?.blockNumber,
    };
}
