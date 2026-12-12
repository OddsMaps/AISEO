import { ViewTransition } from "react";

/**
 * Templates remount on every navigation, so the outgoing page plays "page-out"
 * and the incoming one "page-in" in a single view transition. The header is
 * anchored separately (see globals.css), so routes read as one surface.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="page-surface">{children}</div>
    </ViewTransition>
  );
}
