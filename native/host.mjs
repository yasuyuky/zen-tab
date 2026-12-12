import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("dia.applescript", import.meta.url));
const origin = process.argv[2];

function handle({ action, ids = [] }) {
  if (!/^chrome-extension:\/\/[a-p]{32}\/$/.test(origin)) throw Error();
  if (!["list", "focus", "close"].includes(action)) throw Error();
  if (!Array.isArray(ids) || ids.some(id => typeof id !== "string" || !id)) throw Error();
  if (action === "focus" && ids.length !== 1) throw Error();
  if (action === "close" && !ids.length) throw Error();

  const result = execFileSync("/usr/bin/osascript", [
    script, action, origin + "index.html", ...ids,
  ], {
    // The first read can wait for the macOS Automation permission dialog.
    timeout: action === "list" ? 90000 : 10000,
    maxBuffer: 8 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
  return JSON.parse(result);
}

// sendNativeMessage launches a new process for each request.
let input = Buffer.alloc(0);
for await (const chunk of process.stdin) {
  input = Buffer.concat([input, chunk]);
  if (input.length < 4) continue;
  const length = input.readUInt32LE();
  if (length > 1024 * 1024) break;
  if (input.length < length + 4) continue;

  let body;
  try {
    body = Buffer.from(JSON.stringify(handle(JSON.parse(input.subarray(4)))));
    if (body.length > 1024 * 1024) throw Error();
  } catch {
    body = Buffer.from("null");
  }
  const header = Buffer.alloc(4);
  header.writeUInt32LE(body.length);
  process.stdout.write(Buffer.concat([header, body]));
  break;
}
