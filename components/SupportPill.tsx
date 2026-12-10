"use client";

import React, { useEffect, useRef, useState } from "react";
import { Illustration } from "@/components/Duotone";

const WHATSAPP_URL =
  "https://wa.me/2349066644919?text=" +
  encodeURIComponent("Hello Gali support, I need help with the campus marketplace.");
const FAQ_URL = "https://gali.com.ng/faq";

type Position = { side: "left" | "right"; top: number };

interface SupportPillProps {
  apiPath: string;
  storageKey: string;
}

interface FormState {
  type: "BUG" | "FEATURE";
  subject: string;
  details: string;
  page: string;
  expected: string;
  actual: string;
  email: string;
  screenshotUrl: string;
}

const emptyForm: FormState = {
  type: "BUG",
  subject: "",
  details: "",
  page: "",
  expected: "",
  actual: "",
  email: "",
  screenshotUrl: "",
};

export default function SupportPill({ apiPath, storageKey }: SupportPillProps) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<Position>({ side: "right", top: 0 });
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string; id?: string } | null>(null);
  const pillRef = useRef<HTMLButtonElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Position;
        if ((parsed.side === "left" || parsed.side === "right") && typeof parsed.top === "number") {
          setPosition(parsed);
          return;
        }
      }
    } catch {}
    setPosition({ side: "right", top: Math.max(80, window.innerHeight - 220) });
  }, [storageKey]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(position));
    } catch {}
  }, [position, mounted, storageKey]);

  useEffect(() => {
    const onOpen = () => { setOpen(true); pillRef.current?.focus(); };
    window.addEventListener("gali_open_support", onOpen);
    return () => window.removeEventListener("gali_open_support", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        pillRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function move(dx: number, dy: number) {
    setPosition((p) => {
      const maxTop = Math.max(80, window.innerHeight - 180);
      return { side: p.side, top: Math.min(maxTop, Math.max(80, p.top + dy)) };
    });
    if (dx !== 0) setPosition((p) => ({ ...p, side: dx < 0 ? "left" : "right" }));
  }

  function onPointerDown(e: React.PointerEvent<HTMLButtonElement>) {
    if (open) return;
    dragRef.current = { startX: e.clientX, startY: e.clientY, moved: false };
  }

  function onPointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    const d = dragRef.current;
    if (!d || open) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) d.moved = true;
    if (!d.moved) return;
    setPosition({
      side: e.clientX < window.innerWidth / 2 ? "left" : "right",
      top: Math.max(80, Math.min(window.innerHeight - 180, e.clientY)),
    });
  }

  function onPointerUp() {
    const d = dragRef.current;
    dragRef.current = null;
    if (d && d.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 0);
    }
  }

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!values.subject.trim()) next.subject = "Give the report a short subject.";
    if (values.details.trim().length < 12) next.details = "Add at least 12 characters so we can reproduce it.";
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (!values.page.trim()) next.page = "Tell us which page or screen it happened on.";
    if (values.type === "BUG" && !values.actual.trim()) next.actual = "Describe what actually happened.";
    return next;
  }

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "SUPPORT_PILL" }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Could not send the report.");
      setResult({ ok: true, text: "Thanks. We logged your report and will look at it.", id: data.id });
      setForm(emptyForm);
    } catch (err: any) {
      setResult({ ok: false, text: err?.message || "Network error. Try again." });
    } finally {
      setBusy(false);
    }
  }

  const errorItems = Object.entries(errors).filter(([, v]) => Boolean(v));

  return (
    <>
      <button
        ref={pillRef}
        type="button"
        aria-label={open ? "Close support" : "Open support"}
        aria-expanded={open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onClick={() => { if (!suppressClickRef.current) setOpen((v) => !v); }}
        onPointerCancel={() => { dragRef.current = null; }}
        onKeyDown={(e) => {
          if (open) return;
          if (e.key === "ArrowLeft") { e.preventDefault(); move(-1, 0); }
          if (e.key === "ArrowRight") { e.preventDefault(); move(1, 0); }
          if (e.key === "ArrowUp") { e.preventDefault(); move(0, -32); }
          if (e.key === "ArrowDown") { e.preventDefault(); move(0, 32); }
        }}
        className="fixed z-40 flex min-h-12 items-center gap-2 rounded-full border border-[#1A1A1A] bg-[#1A1A1A] px-4 py-2.5 text-xs font-mono font-black uppercase tracking-wider text-[#13EB66] shadow-[2px_2px_0px_0px_#13EB66] cursor-pointer touch-none select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13EB66] focus-visible:ring-offset-2"
        style={{ [position.side]: 16, top: mounted ? position.top : undefined }}
      >
        <Illustration name="chat" className="w-4 h-4" />
        <span>{open ? "Close" : "Support"}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Gali support"
          className="fixed z-30 w-[min(92vw,360px)] rounded-2xl border border-neutral-200 bg-white p-5 text-left shadow-2xl focus:outline-none"
          style={{ [position.side]: 16, top: Math.max(76, Math.min(position.top - 300, window.innerHeight - 560)) }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-black uppercase tracking-tight text-[#1A1A1A]">Support</h2>
              <p className="mt-1 text-[11px] leading-relaxed text-neutral-600">
                Chat with the Gali team on WhatsApp. We also keep a public question bank and a direct report line for bugs and feature requests.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close support"
              onClick={() => { setOpen(false); pillRef.current?.focus(); }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13EB66]"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#1A1A1A] bg-[#13EB66] px-3 py-2 text-[10px] font-mono font-black uppercase tracking-wider text-[#1A1A1A] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13EB66]"
            >
              <Illustration name="chat" className="w-3.5 h-3.5" /> WhatsApp
            </a>
            <a
              href={FAQ_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-neutral-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13EB66]"
            >
              <Illustration name="spark" className="w-3.5 h-3.5" /> Read FAQs
            </a>
          </div>

          <form onSubmit={submit} className="mt-5 space-y-3 border-t border-neutral-200 pt-4" noValidate>
            <p className="font-mono text-[10px] font-black uppercase tracking-wider text-[#1A1A1A]">Report a bug or request a feature</p>

            {errorItems.length > 0 && (
              <div role="alert" tabIndex={-1} className="rounded-xl border border-red-300 bg-red-50 p-3 text-[11px] text-red-700">
                <p className="font-bold">There is a problem</p>
                <ul className="mt-1 space-y-0.5">
                  {errorItems.map(([key, message]) => (
                    <li key={key}>
                      <a href={`#support-${key}`} className="underline">{message}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {(["BUG", "FEATURE"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={form.type === t}
                  onClick={() => setField("type", t)}
                  className={`min-h-11 rounded-xl border px-2 py-2 text-[10px] font-mono font-bold uppercase tracking-wider cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13EB66] ${form.type === t ? "border-[#1A1A1A] bg-[#13EB66]/15 text-[#1A1A1A]" : "border-neutral-300 bg-white text-neutral-600"}`}
                >
                  {t === "BUG" ? "Bug" : "Feature request"}
                </button>
              ))}
            </div>

            <Field id="support-subject" label="Subject" value={form.subject} onChange={(v) => setField("subject", v)} error={errors.subject} />
            <Field id="support-page" label="Page or screen" value={form.page} onChange={(v) => setField("page", v)} error={errors.page} />
            <div id="support-details">
              <label htmlFor="support-details-input" className="block font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">Details</label>
              <textarea
                id="support-details-input"
                rows={3}
                value={form.details}
                onChange={(e) => setField("details", e.target.value)}
                onBlur={() => setErrors(validate(form))}
                aria-invalid={Boolean(errors.details)}
                aria-describedby={errors.details ? "support-details-error" : undefined}
                className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs focus:outline-none focus:border-[#1A1A1A]"
              />
              {errors.details && <p id="support-details-error" className="mt-1 text-[10px] text-red-600">{errors.details}</p>}
            </div>
            {form.type === "BUG" && (
              <>
                <Field id="support-expected" label="Expected" value={form.expected} onChange={(v) => setField("expected", v)} error={errors.expected} />
                <Field id="support-actual" label="What happened" value={form.actual} onChange={(v) => setField("actual", v)} error={errors.actual} />
              </>
            )}
            <Field id="support-email" label="Email" value={form.email} onChange={(v) => setField("email", v)} error={errors.email} type="email" />
            <Field id="support-screenshotUrl" label="Screenshot link, optional" value={form.screenshotUrl} onChange={(v) => setField("screenshotUrl", v)} error={errors.screenshotUrl} />

            <button
              type="submit"
              disabled={busy}
              className="min-h-12 w-full rounded-xl border border-[#1A1A1A] bg-[#13EB66] px-4 py-3 text-[11px] font-mono font-black uppercase tracking-wider text-[#1A1A1A] cursor-pointer disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13EB66]"
            >
              {busy ? "Sending report..." : "Send report"}
            </button>
            {result && (
              <p role="status" className={`text-[11px] ${result.ok ? "text-[#0a7a36]" : "text-red-600"}`}>
                {result.text}
              </p>
            )}
          </form>
        </div>
      )}
    </>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div id={id}>
      <label htmlFor={`${id}-input`} className="block font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">{label}</label>
      <input
        id={`${id}-input`}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => { if (!value.trim()) return; }}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs focus:outline-none focus:border-[#1A1A1A]"
      />
      {error && <p id={`${id}-error`} className="mt-1 text-[10px] text-red-600">{error}</p>}
    </div>
  );
}
