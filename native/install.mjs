import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const id = process.argv[2];
if (process.platform !== "darwin" || !/^[a-p]{32}$/.test(id)) {
  throw Error("Usage on macOS: node native/install.mjs <Zen Tab extension ID>");
}

const support = join(homedir(), "Library/Application Support");
const chrome = join(support, "Google/Chrome");
const root = existsSync(chrome) ? chrome : join(support, "Dia/User Data");
const hosts = join(root, "NativeMessagingHosts");
const dir = join(support, "Zen Tab");
const name = "com.yasuyuky.zen_tab";
mkdirSync(dir, { recursive: true, mode: 0o700 });
mkdirSync(hosts, { recursive: true });

for (const file of ["host.mjs", "dia.applescript"]) {
  copyFileSync(new URL(file, import.meta.url), join(dir, file));
}
const path = join(dir, "dia-host");
const quote = value => "'" + value.replaceAll("'", "'\\''") + "'";
writeFileSync(path, `#!/bin/sh
exec ${quote(process.execPath)} ${quote(join(dir, "host.mjs"))} "$@"
`, { mode: 0o700 });

const manifest = join(hosts, name + ".json");
writeFileSync(manifest, JSON.stringify({
  name, description: "Zen Tab for Dia", path, type: "stdio",
  allowed_origins: [`chrome-extension://${id}/`],
}, null, 2));
console.log("Installed", manifest, "using", dir);
