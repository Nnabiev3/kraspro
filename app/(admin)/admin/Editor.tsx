"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, ExternalLink, Plus, Trash2 } from "lucide-react";
import { homeCredentialIconFields, homeCredentialIconNames, isImageSource, itemTemplate, labelFor, longFields, type FieldValue, type Fields } from "@/lib/cms/fields";
import { ru } from "@/lib/cms/strings.ru";
import MediaLibrary, { mediaPath, PhotoUpload } from "./MediaLibrary";
import { save } from "./actions";

type Options = { value: string; label: string }[];
export type Panel = { title: string; keys: string[]; hint?: string };
type Version = { values: Fields; revision: number; hasPrevious: boolean };
type Feedback = { text: string; error?: boolean; conflict?: boolean; field?: string };
type Shared = { services: Options; csrf: string; uploadBusy: (busy: boolean) => void; feedback?: Feedback };
type FieldProps = Shared & { name: string; value: FieldValue; update: (value: FieldValue) => void; fieldPath: string; parent?: string; item?: boolean };

function PhotoField({ src, alt, label, csrf, uploadBusy, onChange, optional }: {
  src: string; alt?: string; label: string; csrf: string; uploadBusy: (busy: boolean) => void;
  onChange: (src: string, alt: string) => void; optional?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [library, setLibrary] = useState(false);
  return <fieldset className="cms-photo">
    <legend>{label}</legend>
    {isImageSource(src) ? <Image className="cms-thumbnail" src={src} alt={alt ?? ""} width={280} height={165} unoptimized /> : <p className="cms-hint">{ru.noPhoto}</p>}
    <PhotoUpload csrf={csrf} onBusy={uploadBusy} label={src ? ru.replacePhoto : ru.upload} onUpload={item => onChange(mediaPath(item.id), alt ?? "")} />
    <div className="cms-row">
      <button type="button" className="cms-secondary" onClick={() => { setLibrary(true); dialog.current?.showModal(); }}>{ru.choosePhoto}</button>
      {optional && src && <button type="button" className="cms-text-button" onClick={() => onChange("", "")}>{ru.clear}</button>}
    </div>
    <dialog ref={dialog} className="cms-dialog" aria-label={ru.media} onClose={() => setLibrary(false)}>
      <div className="cms-row cms-dialog-heading"><strong>{ru.media}</strong><button className="cms-secondary" type="button" onClick={() => dialog.current?.close()}>{ru.close}</button></div>
      {library && <MediaLibrary csrf={csrf} select={value => { onChange(value, alt ?? ""); dialog.current?.close(); }} />}
    </dialog>
    {alt !== undefined && <label className="cms-field"><span>{labelFor("alt")}</span><input value={alt} onChange={event => onChange(src, event.target.value)} />
      <small className="cms-hint">{ru.altHint}</small></label>}
  </fieldset>;
}

function Field({ name, value, update, fieldPath, parent, item, ...shared }: FieldProps) {
  const label = labelFor(name, parent);
  const error = shared.feedback?.field === fieldPath ? shared.feedback.text : undefined;
  const options = name === "related" || name === "slug" || name === "service" ? shared.services : undefined;
  if (Array.isArray(value)) {
    const entries = value;
    function move(index: number, offset: number) {
      const next = [...entries];
      [next[index], next[index + offset]] = [next[index + offset], next[index]];
      update(next);
    }
    return <fieldset className="cms-list">
      <legend>{label}</legend>
      {entries.map((entry, index) => <div className="cms-list-item" key={index}>
        <Field {...shared} name={name} value={entry} update={next => update(entries.map((original, i) => i === index ? next : original))}
          fieldPath={fieldPath + "." + index} parent={name} item />
        <div className="cms-row">
          <button type="button" className="cms-icon" disabled={index === 0} onClick={() => move(index, -1)} aria-label={ru.up + " · " + (index + 1)}><ArrowUp size={18} /></button>
          <button type="button" className="cms-icon" disabled={index === entries.length - 1} onClick={() => move(index, 1)} aria-label={ru.down + " · " + (index + 1)}><ArrowDown size={18} /></button>
          <button type="button" className="cms-text-button cms-error" onClick={() => update(entries.filter((_, i) => i !== index))}><Trash2 size={16} />{ru.remove}</button>
        </div>
      </div>)}
      <button type="button" className="cms-secondary" onClick={event => {
        const container = event.currentTarget.closest("fieldset");
        update([...entries, itemTemplate(name)]);
        requestAnimationFrame(() => container?.querySelector<HTMLElement>(":scope > .cms-list-item:last-of-type input, :scope > .cms-list-item:last-of-type textarea, :scope > .cms-list-item:last-of-type select")?.focus());
      }} disabled={entries.length >= 40}><Plus size={18} />{ru.add}</button>
      {error && <small className="cms-error">{error}</small>}
    </fieldset>;
  }
  if (typeof value === "object") {
    if (typeof value.src === "string" && typeof value.alt === "string") {
      return <div data-field={fieldPath} className="cms-stack">
        {typeof value.title === "string" && <Field {...shared} name="title" value={value.title} update={next => update({ ...value, title: next })} fieldPath={fieldPath + ".title"} />}
        <PhotoField src={value.src} alt={value.alt} label={label} csrf={shared.csrf} uploadBusy={shared.uploadBusy}
          onChange={(src, alt) => update({ ...value, src, alt })} optional={name === "shareImage"} />
        {name === "homeBadges" && typeof value.mobileEpaBadge === "boolean" && (
          <Field {...shared} name="mobileEpaBadge" value={value.mobileEpaBadge} fieldPath={fieldPath + ".mobileEpaBadge"}
            update={next => update({ ...value, mobileEpaBadge: next })} />
        )}
        {shared.feedback?.field?.startsWith(fieldPath + ".") && <small className="cms-error">{shared.feedback.text}</small>}
      </div>;
    }
    const children = Object.entries(value).filter(([key]) => key !== "reviewId").map(([key, field]) => <Field {...shared} key={key} name={key} parent={name} value={field}
      fieldPath={fieldPath + "." + key} update={next => update({ ...value, [key]: next })} />);
    return item ? <div className="cms-stack">{children}</div> : <fieldset className="cms-object"><legend>{label}</legend>{children}</fieldset>;
  }
  if (typeof value === "boolean") return <label className="cms-check"><input type="checkbox" checked={value} onChange={event => update(event.target.checked)} />{label}</label>;
  if (typeof value === "number") return <label className="cms-field"><span>{label}</span><select value={value} onChange={event => update(Number(event.target.value))}>{[1, 2, 3, 4, 5].map(rating => <option key={rating}>{rating}</option>)}</select></label>;
  if (homeCredentialIconFields.has(name)) return <label className="cms-field" data-field={fieldPath}>
    <span>{label}</span>
    <select value={value} aria-invalid={Boolean(error)} onChange={event => update(event.target.value)}>
      {homeCredentialIconNames.map(icon => <option key={icon} value={icon}>{labelFor(icon)}</option>)}
    </select>
    {error && <small className="cms-error">{error}</small>}
  </label>;
  if (name === "homeHeroMobileImage") return <div data-field={fieldPath} className="cms-stack">
    <PhotoField src={value} label={label} csrf={shared.csrf} uploadBusy={shared.uploadBusy} onChange={update} optional />
    {error && <small className="cms-error">{error}</small>}
  </div>;

  const seoHint = name === "metaTitle" ? ru.seoTitleHint : name === "metaDescription" ? ru.seoDescriptionHint : "";
  return <label className="cms-field" data-field={fieldPath}>
    <span>{item ? options ? labelFor("service") : name === "sameAs" ? ru.socials : ru.entry : label}</span>
    {options ? <select aria-invalid={Boolean(error)} value={value} onChange={event => update(event.target.value)}>
      <option value="">{ru.chooseService}</option>
      {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select> : longFields.has(name)
      ? <textarea aria-invalid={Boolean(error)} rows={value.length > 160 ? 5 : 3} maxLength={8000} value={value} onChange={event => update(event.target.value)} />
      : <input aria-invalid={Boolean(error)} maxLength={8000} type={name === "date" ? "date" : name === "email" ? "email" : name === "phone" ? "tel" : "text"} value={value} onChange={event => update(event.target.value)} />}
    {seoHint && <small className="cms-hint">{seoHint} <strong>{Array.from(value).length} {ru.characters}</strong></small>}
    {error && <small className="cms-error">{error}</small>}
  </label>;
}

export default function Editor({ id, title, path, initial, panels, services, csrf, siteUrl }: {
  id: string; title: string; path?: string; initial: Version; panels: Panel[]; services: Options; csrf: string; siteUrl?: string;
}) {
  const [values, setValues] = useState(initial.values);
  const [saved, setSaved] = useState(initial);
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>();
  const form = useRef<HTMLFormElement>(null);
  const dirty = JSON.stringify(values) !== JSON.stringify(saved.values);
  const busy = pending || uploading;
  useEffect(() => {
    if (!dirty && !uploading) return;
    function beforeUnload(event: BeforeUnloadEvent) { event.preventDefault(); event.returnValue = ""; }
    function navigation(event: SubmitEvent) {
      if (event.target instanceof HTMLFormElement && event.target.dataset.adminLogout === "true" && !window.confirm(ru.unsaved)) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("submit", navigation, true);
    return () => { window.removeEventListener("beforeunload", beforeUnload); document.removeEventListener("submit", navigation, true); };
  }, [dirty, uploading]);

  async function submit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const restoring = !event;
    if (busy || (restoring ? !window.confirm(ru.restoreConfirm) : !dirty)) return;
    if (restoring && dirty && !window.confirm(ru.unsaved)) return;
    setPending(true);
    setFeedback(undefined);
    try {
      const result = await save(csrf, id, saved.revision, restoring ? undefined : values);
      if ("values" in result && result.values) {
        setValues(result.values);
        setSaved({ values: result.values, revision: result.revision, hasPrevious: result.hasPrevious });
        setFeedback({ text: restoring ? ru.restored : ru.saved });
      } else {
        const field = "field" in result ? result.field : undefined;
        setFeedback({ text: result.error ?? ru.saveError, error: true, conflict: "conflict" in result && result.conflict, field });
        if (field) requestAnimationFrame(() => {
          const label = Array.from(form.current?.querySelectorAll<HTMLElement>("[data-field]") ?? [])
            .find(element => field === element.dataset.field || field.startsWith(element.dataset.field + "."));
          label?.querySelector<HTMLElement>("input,textarea,select")?.focus();
        });
      }
    } catch {
      setFeedback({ text: ru.saveError, error: true });
    } finally {
      setPending(false);
    }
  }

  return <form className="cms-editor" ref={form} onSubmit={submit}>
    <header className="cms-editor-heading">
      <div><h1>{title}</h1>{path && <p className="cms-hint">{path}</p>}</div>
      {path && <a href={path} target="_blank" rel="noreferrer" className="cms-secondary">{ru.open} <ExternalLink size={16} /></a>}
    </header>
    <fieldset className="cms-editor-fields" disabled={busy}>
      {panels.map(panel => <section key={panel.title} className="cms-card cms-stack">
        <h2>{panel.title}</h2>
        {panel.hint && <p className="cms-hint">{panel.hint}</p>}
        {panel.keys.map(key => key === "logo" ? <div key={key} data-field={feedback?.field === "logoAlt" ? "logoAlt" : "logo"}>
          <PhotoField src={String(values.logo)} alt={String(values.logoAlt)} label={labelFor("logo")} csrf={csrf}
            uploadBusy={setUploading} onChange={(src, alt) => setValues(previous => ({ ...previous, logo: src, logoAlt: alt }))} />
          {(feedback?.field === "logoAlt" || feedback?.field === "logo") && <small className="cms-error">{feedback.text}</small>}
        </div> : <Field key={key} name={key} value={values[key]} fieldPath={key} update={next => {
          setValues(previous => ({ ...previous, [key]: next }));
          if (feedback?.field) setFeedback(undefined);
        }} csrf={csrf} services={services} uploadBusy={setUploading} feedback={feedback} />)}
        {panel.title === ru.seo && <div className="cms-snippet">
          <p className="cms-hint">{ru.googlePreview}</p><p className="cms-snippet-url">{siteUrl || path}</p>
          <p className="cms-snippet-title">{String(values.metaTitle || ru.noTitle)}</p>
          <p>{String(values.metaDescription || ru.noDescription)}</p>
        </div>}
      </section>)}
    </fieldset>
    {path && saved.hasPrevious && <button type="button" className="cms-text-button cms-restore" disabled={busy} onClick={() => void submit()}>{ru.restore}</button>}
    <div className="cms-save">
      {feedback && <div className={feedback.error ? "cms-toast cms-error" : "cms-toast"} role={feedback.error ? "alert" : "status"}>
        {feedback.text} {feedback.conflict && <button type="button" className="cms-text-button" onClick={() => window.location.reload()}>{ru.reload}</button>}
      </div>}
      <div className="cms-row">
        <button type="submit" className="cms-primary" disabled={busy || !dirty}>{pending ? ru.saving : ru.publish}</button>
        <button type="button" className="cms-secondary" disabled={busy || !dirty} onClick={() => { setValues(saved.values); setFeedback(undefined); }}>{ru.cancel}</button>
      </div>
    </div>
  </form>;
}
