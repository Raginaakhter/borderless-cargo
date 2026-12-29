"use client";

import { useState, type FormEvent } from "react";
import { buttonClass } from "./button";

const modes = {
  login: { tab: "Log in", title: "Welcome back", button: "Log in" },
  register: { tab: "Register", title: "Create your account", button: "Create account" },
  forgot: { tab: "Forgot", title: "Reset your password", button: "Send reset link" },
};
type Mode = keyof typeof modes;
type Role = "customer" | "staff" | "admin";

export function Login() {
  const [mode, setMode] = useState<Mode>("login");
  const [role, setRole] = useState<Role>("customer");
  const [sent, setSent] = useState(false);

  function show(nextMode: Mode, nextRole: Role = "customer") {
    setMode(nextMode);
    setRole(nextRole);
    setSent(false);
  }
  // Accounts need a backend. Nothing typed here is stored or sent.
  function submit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="w-full max-w-xl">
      <h1 className="heading">{role === "customer" ? modes[mode].title : role === "staff" ? "Staff login" : "Admin login"}</h1>
      <div className="mt-7 grid grid-cols-3 gap-1 rounded-2xl bg-pale p-1.5">
        {(Object.keys(modes) as Mode[]).map((key) => (
          <button key={key} type="button" aria-pressed={key === mode} onClick={() => show(key)} className={`min-h-12 rounded-xl font-semibold transition-colors ${key === mode ? "bg-pine text-white" : "hover:bg-mint"}`}>{modes[key].tab}</button>
        ))}
      </div>
      <form key={mode} onSubmit={submit} className="mt-7 space-y-5">
        {mode === "register" && <div><label className="label" htmlFor="name">Full name</label><input id="name" className="field" autoComplete="name" required /></div>}
        <div><label className="label" htmlFor="email">Email</label><input id="email" className="field" type="email" autoComplete="email" required /></div>
        {mode !== "forgot" && <div><label className="label" htmlFor="password">Password</label><input id="password" className="field" type="password" minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} required /></div>}
        <button className={buttonClass("red", "w-full")}>{modes[mode].button}</button>
        <p role="status" className={sent ? "rounded-2xl bg-pale p-4" : "sr-only"}>{sent && "Accounts are not open yet. You can book as a guest and track with your reference."}</p>
      </form>
      <p className="mt-5 text-ink">
        Work with us?{" "}
        <button type="button" className="link py-1 text-forest" onClick={() => show("login", "staff")}>Staff login</button> or{" "}
        <button type="button" className="link py-1 text-forest" onClick={() => show("login", "admin")}>admin login</button>
      </p>
    </div>
  );
}
