import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const projectRoot = process.cwd();
const outputDirectory = resolve(projectRoot, "dist");

await mkdir(outputDirectory, { recursive: true });
await copyFile(resolve(projectRoot, "index.html"), resolve(outputDirectory, "index.html"));

console.log("Static game copied to dist/index.html");
