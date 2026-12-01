import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

function resolveDirs(): { sourceDir: string; destDir: string } {
  const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!sourceDir || !destDir) {
    throw new Error("missing required directory environment configuration");
  }
  return { sourceDir, destDir };
}

function resolvePaths(): { sourceFile: string; destFile: string } {
  const { sourceDir, destDir } = resolveDirs();
  return {
    sourceFile: join(sourceDir, "POSTS.json"),
    destFile: join(destDir, "POSTS.json"),
  };
}

async function copyPostsFile(): Promise<void> {
  const { sourceFile, destFile } = resolvePaths();
  const payload = await readFile(sourceFile);
  await writeFile(destFile, payload);
}

copyPostsFile().catch((failure: unknown) => {
  const detail = failure instanceof Error ? failure.message : String(failure);
  console.error(`failed to copy POSTS.json: ${detail}`);
  process.exit(1);
});
