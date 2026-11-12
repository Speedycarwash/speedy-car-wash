import type { CallLine, Outlet } from "./types";

/**
 * Group outlets that share a phone line, in outlet order:
 * [{ label: "Putatan & Kepayan", display: "012-397 8046", tel: "tel:+60123978046" }, ...]
 */
export function callLines(outlets: Outlet[]): CallLine[] {
  const byTel = new Map<string, { names: string[]; display: string; tel: string }>();
  for (const o of [...outlets].sort((a, b) => a.sort - b.sort)) {
    const line = byTel.get(o.phoneTel);
    if (line) line.names.push(o.name);
    else byTel.set(o.phoneTel, { names: [o.name], display: o.phoneDisplay, tel: o.phoneTel });
  }
  return [...byTel.values()].map(({ names, display, tel }) => ({
    label: names.join(" & "),
    display,
    tel,
  }));
}
