import type { ReactNode } from "react";

/** Re-mounts on navigation to give each page a gentle fade-up entrance. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
