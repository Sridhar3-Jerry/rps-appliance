import type { ApplianceKey } from "../types";

export const servicePaths = {
  ac: "/ac-service-salem",
  refrigerator: "/fridge-repair-salem",
  "washing-machine": "/washing-machine-repair-salem",
} as const satisfies Record<ApplianceKey, string>;

export function isServicePath(path: string) {
  return Object.values(servicePaths).some((url) => url === path);
}
