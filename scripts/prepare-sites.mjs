import { cp, mkdir } from "node:fs/promises";
import path from "node:path";

const hostingDir = path.join(process.cwd(), "dist", ".openai");
await mkdir(hostingDir, { recursive: true });
await cp(
  path.join(process.cwd(), ".openai", "hosting.json"),
  path.join(hostingDir, "hosting.json"),
);

console.log("Prepared Vinext output for Sites.");
