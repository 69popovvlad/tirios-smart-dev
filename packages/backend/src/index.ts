import { env } from "./env";
import { createChain } from "./chain";
import { createHttpServer } from "./http";
import { runCli } from "./cli";

async function main() {
  const chain = createChain();

  const app = createHttpServer(chain);
  app.listen(env.PORT, () => {
    console.log(`HTTP: http://localhost:${env.PORT}`);
    console.log(`GET  /health`);
    console.log(`GET  /api/property/:id`);
    console.log(`POST /api/property/register`);
    console.log(`PUT  /api/property/:id/active`);
  });

  await runCli(chain);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
