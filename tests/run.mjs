// Chạy song song ba bộ đo
import { spawn } from 'node:child_process';
const codes = await Promise.all(['figma-spec.mjs', 'figma-spec-2.mjs', 'figma-spec-3.mjs'].map((f) => new Promise((r) =>
  spawn(process.execPath, [new URL(f, import.meta.url).pathname], { stdio: 'inherit' }).on('exit', r))));
process.exitCode = codes.some(Boolean) ? 1 : 0;
