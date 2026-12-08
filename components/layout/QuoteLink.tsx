"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export default function QuoteLink({ href, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  return <Link {...props} href={pathname === "/" ? "#quote" : href} />;
}
