import { stdin as input, stdout as output } from "node:process";
import { createInterface } from "node:readline/promises";
import { ChainCtx } from "./chain";
import { toJson } from "./serialize";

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
        const net = await chain.provider.getNetwork();
        output.write(
          `\n${toJson({
            chainId: net.chainId,
            contract: (chain.apiRead as any).address ?? "unknown",
            write: Boolean(chain.apiWrite),
          })}\n\n`
        );
      },
    },
    {
      key: "2",
      title: "Get property",
      run: async () => {
        const id = BigInt(await ask("propertyId: "));
        const p = await chain.apiRead.getProperty(id);
        output.write(`\n${toJson({ id, ...p })}\n\n`);
      },
    },
    {
      key: "3",
      title: "Register property (write)",
      run: async () => {
        if (!chain.apiWrite) {
          output.write("\nWrite disabled: set PRIVATE_KEY\n\n");
          return;
        }
        const propertyId = BigInt(await ask("propertyId: "));
        const price = BigInt(await ask("price: "));
        const tx = await chain.apiWrite.registerProperty(propertyId, price);
        const r = await tx.wait();
        output.write(`\nTX: ${r?.hash ?? tx.hash}\n\n`);
      },
    },
    {
      key: "4",
      title: "Set property active (write)",
      run: async () => {
        if (!chain.apiWrite) {
          output.write("\nWrite disabled: set PRIVATE_KEY\n\n");
          return;
        }
        const propertyId = BigInt(await ask("propertyId: "));
        const activeRaw = (await ask("active (true/false): ")).toLowerCase();
        const active = activeRaw === "true" || activeRaw === "1" || activeRaw === "yes";
        const tx = await chain.apiWrite.setPropertyActive(propertyId, active);
        const r = await tx.wait();
        output.write(`\nTX: ${r?.hash ?? tx.hash}\n\n`);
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
      output.write(`\nError: ${e?.message ?? String(e)}\n\n`);
    }
  }
}
