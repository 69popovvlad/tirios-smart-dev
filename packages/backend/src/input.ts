export class InputError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "InputError";
    }
}

export function parseBigInt(x: unknown, name = "value"): bigint {
    if (typeof x === "bigint") return x;

    if (typeof x === "number") {
        if (!Number.isFinite(x) || !Number.isInteger(x)) {
            throw new InputError(`Invalid ${name}: expected integer`);
        }
        return BigInt(x);
    }

    if (typeof x === "string") {
        const s = x.trim();
        if (!s) throw new InputError(`Invalid ${name}: empty string`);
        try {
            return BigInt(s);
        } catch {
            throw new InputError(`Invalid ${name}: not a bigint`);
        }
    }

    throw new InputError(`Invalid ${name}: expected bigint-like`);
}

export function parseBool(x: unknown, name = "value"): boolean {
    if (x === true || x === 1) return true;
    if (x === false || x === 0) return false;

    if (typeof x === "string") {
        const v = x.trim().toLowerCase();
        if (["true", "1", "yes", "y", "on"].includes(v)) return true;
        if (["false", "0", "no", "n", "off"].includes(v)) return false;
        throw new InputError(`Invalid ${name}: not a boolean`);
    }

    throw new InputError(`Invalid ${name}: expected boolean-like`);
}
