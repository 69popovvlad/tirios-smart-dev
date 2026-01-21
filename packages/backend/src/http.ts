import express from "express";
import cors from "cors";
import { ChainCtx } from "./chain";
import { toJsonable } from "./serialize";
import { parseBigInt, parseBool, InputError } from "./input";
import { WriteDisabledError } from "./app/property";
import * as app from "./app/property";

function isInputError(e: unknown) {
  return e instanceof InputError;
}

function isWriteDisabled(e: unknown) {
  return e instanceof WriteDisabledError;
}

export function createHttpServer(chain: ChainCtx) {
  const appServer = express();

  appServer.use(cors());
  appServer.use(express.json());

  appServer.get("/health", async (_req, res) => {
    try {
      const r = await app.health(chain);
      res.json(toJsonable(r));
    } catch (e: any) {
      res.status(500).json({ error: e?.message ?? String(e) });
    }
  });

  appServer.get("/api/property/:id", async (req, res) => {
    try {
      const id = parseBigInt(req.params.id, "id");
      const r = await app.getProperty(chain, id);
      res.json(toJsonable(r));
    } catch (e: any) {
      const status = isInputError(e) ? 400 : 500;
      res.status(status).json({ error: e?.message ?? String(e) });
    }
  });

  appServer.post("/api/property/register", async (req, res) => {
    try {
      const propertyId = parseBigInt(req.body?.propertyId, "propertyId");
      const price = parseBigInt(req.body?.price, "price");
      const r = await app.registerProperty(chain, propertyId, price);
      res.json(toJsonable(r));
    } catch (e: any) {
      const status = isWriteDisabled(e) || isInputError(e) ? 400 : 500;
      res.status(status).json({
        error: e?.message ?? String(e),
        ...(isWriteDisabled(e)
          ? { info: "Set PRIVATE_KEY to enable write operations" }
          : null),
      });
    }
  });

  appServer.put("/api/property/:id/active", async (req, res) => {
    try {
      const id = parseBigInt(req.params.id, "id");
      const active = parseBool(req.body?.active, "active");
      const r = await app.setPropertyActive(chain, id, active);
      res.json(toJsonable(r));
    } catch (e: any) {
      const status = isWriteDisabled(e) || isInputError(e) ? 400 : 500;
      res.status(status).json({
        error: e?.message ?? String(e),
        ...(isWriteDisabled(e)
          ? { info: "Set PRIVATE_KEY to enable write operations" }
          : null),
      });
    }
  });

  return appServer;
}
