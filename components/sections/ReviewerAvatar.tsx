"use client";

import { useState } from "react";

export default function ReviewerAvatar({ name, photoUrl }: { name: string; photoUrl?: string }) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => Array.from(part)[0] ?? "").join("").toUpperCase();
  return <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-wash text-sm font-bold text-accent">
    {photoUrl && failedUrl !== photoUrl
      // eslint-disable-next-line @next/next/no-img-element -- Keep Google's avatar URL without proxying or storing the image.
      ? <img src={photoUrl} width={40} height={40} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer"
          onError={() => setFailedUrl(photoUrl)} className="size-full object-cover" />
      : initials}
  </span>;
}
