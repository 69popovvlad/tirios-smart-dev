import { stdin as input, stdout as output } from "node:process";
import { createInterface } from "node:readline/promises";
import { ChainCtx } from "./chain";
import { toJson } from "./serialize";
import { parseBigInt, parseBool, InputError } from "./input";
import * as app from "./app/property";

type MenuItem = {
  key: string;
  title: string;
  run: () => Promise<void>;
};

export async function runCli(chain: ChainCtx) {
  const rl = createInterface({ input, output });
  const ask = async (q: string) => (await rl.question(q)).trim();

  const menu: MenuItem[] = [
    {
      key: "1",
      title: "Health (print network + contract)",
      run: async () => {
        const r = await app.health(chain);
        output.write(`\n${toJson(r)}\n\n`);
      },
    },
    {
      key: "2",
      title: "Get property",
      run: async () => {
        const id = parseBigInt(await ask("propertyId: "), "propertyId");
        const r = await app.getProperty(chain, id);
        output.write(`\n${toJson(r)}\n\n`);
      },
    },
    {
      key: "3",
      title: "Register property (write)",
      run: async () => {
        const propertyId = parseBigInt(await ask("propertyId: "), "propertyId");
        const price = parseBigInt(await ask("price: "), "price");
        const r = await app.registerProperty(chain, propertyId, price);
        output.write(`\n${toJson(r)}\n\n`);
      },
    },
    {
      key: "4",
      title: "Set property active (write)",
      run: async () => {
        const propertyId = parseBigInt(await ask("propertyId: "), "propertyId");
        const active = parseBool(await ask("active (true/false): "), "active");
        const r = await app.setPropertyActive(chain, propertyId, active);
        output.write(`\n${toJson(r)}\n\n`);
      },
    },
    {
      key: "0",
      title: "Exit",
      run: async () => {
        rl.close();
        process.exit(0);
      },
    },
  ];

  while (true) {
    output.write("\n=== Tirios CLI ===\n");
    for (const m of menu) output.write(`${m.key}) ${m.title}\n`);
    const choice = await ask("> ");

    const item = menu.find((x) => x.key === choice);
    if (!item) {
      output.write("\nUnknown option\n");
      continue;
    }

    try {
      await item.run();
    } catch (e: any) {
      const msg = e instanceof InputError ? e.message : e?.message ?? String(e);
      output.write(`\nError: ${msg}\n\n`);
    }
  }
}
