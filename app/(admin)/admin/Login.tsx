"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ru } from "@/lib/cms/strings.ru";
import { login } from "./actions";

function LoginButton() {
  const { pending } = useFormStatus();
  return <button type="submit" className="cms-primary" disabled={pending}>{pending ? ru.entering : ru.enter}</button>;
}

export default function Login() {
  const [message, action] = useActionState(login, "");
  return <form action={action} className="cms-stack">
    <label className="cms-field"><span>{ru.password}</span><input type="password" name="password" autoComplete="current-password" required maxLength={1024} /></label>
    {message && <p role="alert" className="cms-error">{message}</p>}
    <LoginButton />
  </form>;
}
