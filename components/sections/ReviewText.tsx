"use client";

import { useEffect, useId, useRef, useState } from "react";

export default function ReviewText({ text }: { text: string }) {
  const id = useId();
  const quote = useRef<HTMLQuoteElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [truncated, setTruncated] = useState(false);

  useEffect(() => {
    const element = quote.current;
    if (!element || expanded) return;
    const check = () => setTruncated(element.scrollHeight > element.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(element);
    return () => observer.disconnect();
  }, [expanded, text]);

  return (
    <>
      <blockquote id={id} ref={quote} className={`my-3 text-copy${expanded ? "" : " max-md:line-clamp-6"}`}>{text}</blockquote>
      {truncated && (
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(value => !value)}
          className="-mt-2 mb-2 min-h-11 min-w-11 self-start text-sm font-semibold text-accent underline underline-offset-4 md:hidden">
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </>
  );
}
