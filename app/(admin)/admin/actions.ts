"use server";

import { redirect } from "next/navigation";
import { signIn, signOut, validMutation } from "@/lib/cms/auth";
import { getDefinition, storageDocumentId, validateDocument } from "@/lib/cms/editor";
import { mediaIds, publishDocument, readDocument, restoreDocument, documentContent } from "@/lib/cms/storage";
import { ru } from "@/lib/cms/strings.ru";

export async function login(_previous: string, form: FormData) {
  const attempt = form.get("password");
  if (typeof attempt !== "string") return ru.wrongPassword;
  let result;
  try {
    result = await signIn(attempt);
  } catch (error) {
    const code = error instanceof Error && "code" in error ? error.code : undefined;
    const reason = typeof code === "string" && /^(?:(?:ER|WARN|PROTOCOL|MYSQL)_[A-Z0-9_]+|E[A-Z0-9]+)$/.test(code)
      ? code : "UNEXPECTED_LOGIN_ERROR";
    console.error("Admin login failed", reason);
    return ru.unavailable;
  }
  if (result === "limited") return ru.limited;
  if (result !== "success") return ru.wrongPassword;
  redirect("/admin");
}

export async function logout(form: FormData) {
  await signOut(form.get("csrf"));
  redirect("/admin");
}

export async function save(csrf: string, id: string, revision: number, values?: unknown) {
  try {
    if (!await validMutation(csrf)) return { error: ru.sessionError } as const;
    const definition = typeof id === "string" && getDefinition(id);
    if (!definition || !Number.isSafeInteger(revision) || revision < 0) return { error: ru.invalidPage } as const;
    const storageId = storageDocumentId(id);
    if (values === undefined) {
      const row = await restoreDocument(storageId, revision);
      return row
        ? { values: documentContent(row, definition.defaults), revision: revision + 1, hasPrevious: true } as const
        : { error: ru.conflict, conflict: true } as const;
    }
    const parsed = validateDocument(id, values);
    if ("error" in parsed) return parsed;
    const saved = await publishDocument(storageId, parsed.value, revision, definition.defaults);
    if (saved) return { values: parsed.value, revision: revision + 1, hasPrevious: true } as const;
    const row = await readDocument(storageId);
    return (row?.revision ?? 0) === revision && mediaIds(JSON.stringify(parsed.value)).length > 0
      ? { error: ru.mediaConflict } as const
      : { error: ru.conflict, conflict: true } as const;
  } catch (error) {
    console.error("Admin write failed", error);
    return { error: ru.saveError } as const;
  }
}
