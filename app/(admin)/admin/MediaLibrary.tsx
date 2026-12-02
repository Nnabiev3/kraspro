"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { ru } from "@/lib/cms/strings.ru";

type Photo = { id: string; name: string; deleting?: number };
export const mediaPath = (id: string) => "/media/" + id;

async function responseData(response: Response) {
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || ru.loadError);
  return data;
}

export function PhotoUpload({ csrf, multiple, onUpload, label = ru.upload, onBusy }: {
  csrf: string; multiple?: boolean; onUpload: (photo: Photo) => void; label?: string; onBusy?: (busy: boolean) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [dragging, setDragging] = useState(false);

  async function upload(files: FileList | null) {
    if (!files?.length || busy) return;
    setBusy(true);
    onBusy?.(true);
    setError(false);
    setMessage("");
    const problems: string[] = [];
    try {
      for (const file of Array.from(files).slice(0, multiple ? files.length : 1)) {
        try {
          if (file.size > 5 * 1024 * 1024 || !/\.(jpe?g|png|webp)$/i.test(file.name)) throw new Error(ru.fileError);
          const response = await fetch("/api/admin/media?name=" + encodeURIComponent(file.name), {
            method: "POST", body: file, headers: { "x-csrf-token": csrf },
          });
          const { item } = await responseData(response);
          onUpload(item);
        } catch (problem) {
          problems.push(file.name + " — " + (problem instanceof Error ? problem.message : ru.uploadError));
        }
      }
      setError(problems.length > 0);
      setMessage(problems.length ? problems.join("\n") : ru.uploadDone);
    } finally {
      if (input.current) input.current.value = "";
      setBusy(false);
      onBusy?.(false);
    }
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    if (!input.current?.matches(":disabled")) void upload(event.dataTransfer.files);
  }

  return <div className="cms-drop" data-dragging={dragging}
    onDragOver={event => { if (!Array.from(event.dataTransfer.types).includes("Files")) return; event.preventDefault(); setDragging(true); }}
    onDragLeave={() => setDragging(false)} onDrop={drop}>
    <input ref={input} hidden type="file" accept=".jpeg,.jpg,.png,.webp,image/jpeg,image/png,image/webp" multiple={multiple} onChange={event => void upload(event.target.files)} disabled={busy} />
    <button className="cms-secondary" type="button" disabled={busy} onClick={() => input.current?.click()}><Upload size={17} />{busy ? ru.uploadActive : label}</button>
    <p className="cms-hint">{ru.uploadHint}</p>
    {message && <p className={error ? "cms-error cms-upload-message" : "cms-hint"} role={error ? "alert" : "status"}>{message}</p>}
  </div>;
}

export default function MediaLibrary({ csrf, select }: { csrf: string; select?: (src: string) => void }) {
  const [items, setItems] = useState<Photo[]>([]);
  const [offset, setOffset] = useState(0);
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  async function load(start: number, picking: boolean, signal?: AbortSignal) {
    setLoading(true);
    setError("");
    try {
      const result: { items: Photo[]; more: boolean } = await responseData(await fetch(`/api/admin/media?offset=${start}&picker=${Number(picking)}`, { signal }));
      setItems(previous => start ? [...previous, ...result.items.filter(item => !previous.some(photo => photo.id === item.id))] : result.items);
      setOffset(start + result.items.length);
      setMore(result.more);
    } catch (problem) {
      if (!signal?.aborted) setError(problem instanceof Error ? problem.message : ru.loadError);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  const picking = Boolean(select);
  useEffect(() => {
    const controller = new AbortController();
    void load(0, picking, controller.signal);
    return () => controller.abort();
  }, [picking]);

  async function remove(item: Photo) {
    if (!window.confirm(ru.deleteConfirm)) return;
    setBusy(item.id);
    setError("");
    try {
      await responseData(await fetch("/api/admin/media?id=" + item.id, {
        method: "DELETE", headers: { "x-csrf-token": csrf },
      }));
      setItems(previous => previous.filter(photo => photo.id !== item.id));
      setOffset(previous => Math.max(0, previous - 1));
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : ru.deleteError);
    } finally {
      setBusy("");
    }
  }

  async function copy(source: string) {
    setError("");
    try {
      await navigator.clipboard.writeText(new URL(source, window.location.origin).href);
      setMessage(ru.copied);
    } catch {
      setError(ru.copyError);
    }
  }

  return <div className="cms-stack">
    {!select && <PhotoUpload csrf={csrf} multiple onUpload={item => { setItems(previous => [item, ...previous]); setOffset(value => value + 1); }} />}
    {message && <p role="status">{message}</p>}
    {error && <div role="alert" className="cms-error">{error} <button type="button" className="cms-text-button" onClick={() => void load(0, picking)}>{ru.reload}</button></div>}
    {!items.length && loading && <div className="cms-media-grid" aria-busy="true" aria-label={ru.loading}>{[0, 1, 2].map(key => <div key={key} className="cms-skeleton" />)}</div>}
    {!loading && !items.length && !error && <p className="cms-hint">{ru.noPhotos}</p>}
    {items.length > 0 && <ul className="cms-media-grid">{items.map(item => {
      const source = mediaPath(item.id);
      return <li className="cms-media-card" key={item.id}>
        {!item.deleting && <a href={source} target="_blank" rel="noreferrer" aria-label={item.name}><Image src={source} alt="" width={300} height={180} unoptimized /></a>}
        <p title={item.name}>{item.name}</p>
        <div className="cms-row">
          {select ? <button className="cms-secondary" type="button" onClick={() => select(source)}>{ru.choosePhoto}</button> : <>
            {!item.deleting && <button type="button" className="cms-text-button" onClick={() => void copy(source)}>{ru.copy}</button>}
            <button type="button" className="cms-text-button cms-error" disabled={Boolean(busy)} onClick={() => void remove(item)}>{busy === item.id ? ru.deleting : ru.remove}</button>
          </>}
        </div>
      </li>;
    })}</ul>}
    {more && <button className="cms-secondary" type="button" disabled={loading} onClick={() => void load(offset, picking)}>{loading ? ru.loading : ru.more}</button>}
  </div>;
}
