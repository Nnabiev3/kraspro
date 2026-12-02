"use client";

import { useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { ru } from "@/lib/cms/strings.ru";

export type PageGroup = { title: string; pages: { path: string; title: string }[] };

export default function PagePicker({ groups }: { groups: PageGroup[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const matches = groups.map(group => ({ ...group, pages: group.pages.filter(page => (page.title + " " + page.path).toLowerCase().includes(needle)) }))
    .filter(group => group.pages.length);
  return <div className="cms-stack">
    <label className="cms-search"><Search size={20} aria-hidden="true" /><input placeholder={ru.search} aria-label={ru.search} type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
    {!matches.length && <p className="cms-hint" role="status">{ru.noMatch}</p>}
    {matches.map((group, index) => <details className="cms-group" key={group.title} open={Boolean(needle) || index === 0}>
      <summary>{group.title} <small>{group.pages.length}</small></summary>
      <ul>{group.pages.map(page => <li key={page.path} className="cms-list-row">
        <div><strong>{page.title}</strong><small>{page.path}</small></div>
        <div className="cms-row"><a href={page.path} target="_blank" rel="noreferrer" className="cms-text-button">{ru.open} <ExternalLink size={15} /></a>
        <a href={"/admin?page=" + encodeURIComponent(page.path)} className="cms-secondary">{ru.edit}</a></div>
      </li>)}</ul>
    </details>)}
  </div>;
}
