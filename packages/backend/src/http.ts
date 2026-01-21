import express from "express";
import cors from "cors";
import { ChainCtx } from "./chain";
import { toPlain } from "./serialize";

function parseBool(x: any): boolean {
  if (x === true || x === 1) return true;
  if (x === false || x === 0) return false;
  if (typeof x === "string") {
    const v = x.trim().toLowerCase();
    if (["true", "1", "yes", "y", "on"].includes(v)) return true;
    if (["false", "0", "no", "n", "off"].includes(v)) return false;
  }
  return Boolean(x);
}

export function createHttpServer(chain: ChainCtx) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", async (_req: any, res: any) => {
    try {
      const net = await chain.provider.getNetwork();
      res.json(
        toPlain({
          status: "ok",
          chainId: net.chainId,
          contract: (chain.apiRead as any).address ?? "unknown",
          hasSigner: Boolean(chain.apiWrite),
          timestamp: new Date().toISOString(),
        })
      );
    } catch (e: any) {
      res.status(500).json({ error: e?.message ?? String(e) });
    }
  });

  app.get("/api/property/:id", async (req: any, res: any) => {
    try {
      const id = BigInt(req.params.id);
      const p = await chain.apiRead.getProperty(id);

      res.json(
        toPlain({
          success: true,
          id,
          ...p,
        })
      );
    } catch (e: any) {
      res.status(500).json({ error: e?.message ?? String(e) });
    }
  });

  app.post("/api/property/register", async (req: any, res: any) => {
    try {
      if (!chain.apiWrite) {
        return res.status(400).json({
          error: "Write disabled",
          info: "Set PRIVATE_KEY to enable write operations",
        });
      }

      const propertyId = BigInt(req.body?.propertyId);
      const price = BigInt(req.body?.price);

      const tx = await chain.apiWrite.registerProperty(propertyId, price);
      const receipt = await tx.wait();

      res.json(
        toPlain({
          success: true,
          txHash: receipt?.hash ?? tx.hash,
          blockNumber: receipt?.blockNumber,
        })
      );
    } catch (e: any) {
      res.status(500).json({ error: e?.message ?? String(e) });
    }
  });

  app.put("/api/property/:id/active", async (req: any, res: any) => {
    try {
      if (!chain.apiWrite) {
        return res.status(400).json({
          error: "Write disabled",
          info: "Set PRIVATE_KEY to enable write operations",
        });
      }

      const id = BigInt(req.params.id);
      const active = parseBool(req.body?.active);

      const tx = await chain.apiWrite.setPropertyActive(id, active);
      const receipt = await tx.wait();

      res.json(
        toPlain({
          success: true,
          txHash: receipt?.hash ?? tx.hash,
          blockNumber: receipt?.blockNumber,
        })
      );
    } catch (e: any) {
      res.status(500).json({ error: e?.message ?? String(e) });
    }
  });

  return app;
}
