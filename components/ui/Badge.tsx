import type { ReactNode } from "react";
/** Displays a short label. */
export default function Badge({children}: {children: ReactNode}) { return <span className="inline-flex rounded-full bg-wash px-3 py-1 text-sm font-semibold text-white">{children}</span>; }
