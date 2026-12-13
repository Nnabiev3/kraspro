"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/** Runs the in-page action without removing the established fallback URL. */
export default function ServiceJumpLink({ targetId, ...props }: ComponentProps<typeof Link> & { targetId: string }) {
  return <Link {...props} onClick={event => {
    props.onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    window.location.hash = targetId;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }} />;
}
