/* eslint-disable @next/next/no-html-link-for-pages -- Admin links intentionally use fresh document loads. */
import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, FileText, Images, LayoutPanelTop, LogOut, Menu, Settings2 } from "lucide-react";
import { editorPassword, editorSession } from "@/lib/cms/auth";
import { getDefinition, getEditorDocument, pageGroups, serviceOptions } from "@/lib/cms/editor";
import { storageReady } from "@/lib/cms/storage";
import { ru } from "@/lib/cms/strings.ru";
import { absoluteUrl } from "@/lib/seo";
import { logout } from "./actions";
import Editor, { type Panel } from "./Editor";
import Login from "./Login";
import MediaLibrary from "./MediaLibrary";
import PagePicker from "./PagePicker";

export const metadata: Metadata = { title: ru.admin + " | KrasPro", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const sections = [
  { id: "pages", label: ru.pages, icon: FileText, href: "/admin" },
  { id: "general", label: ru.general, icon: Settings2, href: "/admin?section=general" },
  { id: "header", label: ru.layout, icon: LayoutPanelTop, href: "/admin?section=header" },
  { id: "media", label: ru.media, icon: Images, href: "/admin?section=media" },
] as const;

const pagePanels: Panel[] = [
  { title: "Блок отзывов на сайте", keys: ["reviewBlockEnabled", "reviewBlockTitle", "reviewBlockLinkLabel", "reviewBlockAutoplay", "reviews"], hint: "Настройки общие для всех публичных страниц. В слайдере до шести свежих записей. Рейтинг и URL профиля Google меняются в общих настройках." },
  { title: ru.hero, keys: ["hero", "homeHeroMobileImage", "homeHeroMobile", "title", "h1", "heroSubhead", "introduction", "heroImage"], hint: ru.heroHint },
  { title: ru.content, keys: ["introduction", "approach", "story", "contactsTitle", "nextTitle", "nextDescription", "coverageLink", "disclosure", "emptyText", "navLabel", "introTitle", "intro", "subServices", "benefitsTitle", "benefits", "related", "featured", "quoteTitle", "quoteDescription", "commitments", "areasTitle", "areasDescription", "listTitle", "listDescription", "communitiesTitle", "coverageNote", "limitsTitle", "limits", "planningTitle", "planningText", "focusTitle", "paragraphs", "checklist", "examples", "sampleReviews", "housingText", "permitText", "historicText", "addressText", "issues", "neighborhoods", "localHomes", "localNotes"] },
  { title: ru.gallery, keys: ["galleryTitle", "gallery", "image", "caption"] },
  { title: ru.process, keys: ["processTitle", "process"] },
  { title: ru.faq, keys: ["faqTitle", "faqs", "hubFaqs"] },
  { title: ru.cta, keys: ["cta"] },
  { title: ru.seo, keys: ["metaTitle", "metaDescription", "shareImage"] },
];

function panelsFor(id: string, defaults: object): Panel[] {
  const keys = Object.keys(defaults).filter(key => key !== "logoAlt");
  if (id === "general") return [{ title: ru.general, keys: keys.filter(key => !["responseTime", "reviewUrl", "epaCertification"].includes(key)) }];
  if (id === "header" || id === "footer") return [{ title: id === "header" ? ru.header : ru.footer, keys }];
  const used = new Set<string>();
  const panels = pagePanels.map(panel => {
    const visible = panel.keys.filter(key => keys.includes(key) && !used.has(key));
    visible.forEach(key => used.add(key));
    return { ...panel, title: panel.title === ru.content && ("intro" in defaults || "focusTitle" in defaults) ? ru.serviceContent : panel.title, keys: visible };
  });
  const unassigned = keys.filter(key => !used.has(key));
  if (unassigned.length) panels.find(panel => panel.title === ru.content || panel.title === ru.serviceContent)?.keys.push(...unassigned);
  return panels.filter(panel => panel.keys.length);
}

function Brand() {
  return <div className="cms-brand">
    <Image src="/images/brand/logo-icon-transparent.svg" alt="" width={38} height={35} unoptimized />
    <div><strong>KrasPro</strong><small>{ru.admin}</small></div>
  </div>;
}

function Navigation({ section, csrf }: { section: string; csrf: string }) {
  return <>
    <nav aria-label={ru.navigation}>{sections.map(({ id, label, icon: Icon, href }) =>
      <a href={href} key={id} aria-current={section === id || (section === "footer" && id === "header") ? "page" : undefined}><Icon size={20} aria-hidden="true" />{label}</a>)}</nav>
    <div className="cms-sidebar-bottom">
      <a href="/" target="_blank" rel="noreferrer"><ExternalLink size={18} />{ru.site}</a>
      <form action={logout} data-admin-logout="true"><input type="hidden" name="csrf" value={csrf} /><button type="submit"><LogOut size={18} />{ru.logout}</button></form>
    </div>
  </>;
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ section?: string | string[]; page?: string | string[] }> }) {
  const auth = await editorSession().catch(() => { console.error("Admin session read failed"); return null; });
  if (!auth) return <main className="cms cms-login" lang="ru">
    <div className="cms-card cms-stack"><Brand /><h1>{ru.login}</h1>
      {editorPassword() && storageReady() ? <Login /> : <p role="status">{ru.unavailable}</p>}
      <a href="/" className="cms-text-button">{ru.site} <ExternalLink size={16} /></a>
    </div>
  </main>;

  const query = await searchParams;
  const requested = typeof query.section === "string" ? query.section : "";
  const section = ["general", "header", "footer", "media"].includes(requested) ? requested : "pages";
  const path = section === "pages" && typeof query.page === "string" ? query.page : undefined;
  const id = section === "pages" ? path && "page:" + path : section;
  const definition = id ? getDefinition(id) : undefined;
  const initial = definition && id ? await getEditorDocument(id, definition.defaults).catch(() => {
    console.error("Admin document load failed");
    return undefined;
  }) : undefined;

  return <div className="cms cms-workspace" lang="ru">
    <aside className="cms-sidebar"><Brand /><Navigation section={section} csrf={auth.csrf} /></aside>
    <details className="cms-mobile"><summary><Menu size={21} />{ru.menu}<strong>KrasPro</strong></summary><Navigation section={section} csrf={auth.csrf} /></details>
    <main className="cms-main">
      {section === "media" ? <><h1>{ru.media}</h1><MediaLibrary csrf={auth.csrf} /></>
        : !id ? <><h1>{ru.pages}</h1><PagePicker groups={pageGroups.map(group => ({ title: group.title, pages: group.pages.map(({ title, path }) => ({ title, path })) }))} /></>
        : <>{path && <a href="/admin" className="cms-text-button">{ru.back}</a>}
          {(section === "header" || section === "footer") && <nav aria-label={ru.layout} className="cms-row">
            <a href="/admin?section=header" className="cms-secondary" aria-current={section === "header" ? "page" : undefined}>{ru.header}</a>
            <a href="/admin?section=footer" className="cms-secondary" aria-current={section === "footer" ? "page" : undefined}>{ru.footer}</a>
          </nav>}
          {definition && initial ? <Editor key={id} id={id} title={definition.title} path={path} initial={initial}
            panels={panelsFor(id, definition.defaults)} services={serviceOptions} csrf={auth.csrf} siteUrl={path && absoluteUrl(path)} />
            : <p role="alert" className="cms-error">{definition ? ru.loadError : ru.invalidPage}</p>}
        </>}
    </main>
  </div>;
}
