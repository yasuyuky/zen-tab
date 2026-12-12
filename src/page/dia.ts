import type { TabInfo } from "./types";

type Request = { action: "list" } | { action: "focus" | "close"; ids: string[] };
type Send = (message: Request) => Promise<unknown>;

export function parseDiaTabs(data: unknown): TabInfo[] {
  if (!Array.isArray(data)) throw Error("Dia did not return tabs");
  const [current, ids, titles, urls, pinned] = data;
  if (
    !Array.isArray(ids) ||
    !ids.includes(current) ||
      ![titles, urls, pinned].every(a => Array.isArray(a) && a.length === ids.length)
  ) {
    throw Error("Invalid Dia tab list");
  }

  return ids.flatMap((id, i) => {
    if (id === current) return [];
    if (typeof id !== "string" || typeof pinned[i] !== "boolean") {
      throw Error("Invalid Dia tab");
    }
    const url = urls[i] || "";
    const title = titles[i] || url || "New Tab";
    return [{ id, dia: true, title, url, pinned: pinned[i] }];
  });
}

export function createDiaClient(send: Send) {
  // A Zen Tab page lives until the user switches tabs. Reuse its snapshot while typing.
  let snapshot: Promise<TabInfo[]> | undefined;
  return {
    list() {
      return snapshot ??= send({ action: "list" }).then(parseDiaTabs);
    },
    async act(action: "focus" | "close", ids: string[]) {
      try {
        if (await send({ action, ids }) !== true) throw Error("Dia action failed");
      } finally {
        snapshot = undefined;
      }
    },
  };
}
