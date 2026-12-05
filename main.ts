import { mkdirSync, writeFileSync } from "node:fs";

const tagline: string =
  "Nightshift measures real x402 agent-payments economy on-chain, corrections published, not buried.";

const outputDir: string = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${tagline}\n`, "utf8");
