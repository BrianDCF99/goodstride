import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const source = path.join(process.cwd(), "data", "waitlist.ndjson");
const destination = path.join(process.cwd(), "data", "waitlist.csv");

function csv(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

try {
  const rows = (await readFile(source, "utf8"))
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));

  const output = [
    "email,city,dogName,createdAt",
    ...rows.map((row) => [row.email, row.city, row.dogName, row.createdAt].map(csv).join(",")),
  ].join("\n");

  await writeFile(destination, `${output}\n`, "utf8");
  console.log(`Exported ${rows.length} signup${rows.length === 1 ? "" : "s"} to ${destination}`);
} catch (error) {
  if (error.code === "ENOENT") {
    console.log("No waitlist signups yet.");
    process.exit(0);
  }
  throw error;
}
