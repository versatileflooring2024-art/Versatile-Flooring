"use client";

import { useState } from "react";
import { upsertSeoSetting } from "@/lib/api/seo.functions";
import { auditSeoFields } from "@/lib/seo-audit";
import { SEO_PATH_OPTIONS, type SeoSetting } from "@/lib/seo-types";

type SeoFormData = Omit<SeoSetting, "id" | "createdAt" | "updatedAt">;

const emptyForm: SeoFormData = {
  path: "",
  title: "",
  description: "",
  keywords: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  canonical: "",
  robots: "index,follow",
  schemaJson: "",
};

function toFormData(initial?: SeoSetting): SeoFormData {
  if (!initial) return emptyForm;
  const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...data } = initial;
  void _id;
  void _createdAt;
  void _updatedAt;
  return data;
}

type Props = {
  initial?: SeoSetting;
  onSuccess: () => void;
  onCancel: () => void;
};

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminSeoForm({ initial, onSuccess, onCancel }: Props) {
  const [form, setForm] = useState<SeoFormData>(() => toFormData(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const audit = auditSeoFields(form);

  function set<K extends keyof SeoFormData>(key: K, value: SeoFormData[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (form.schemaJson.trim()) JSON.parse(form.schemaJson);
      await upsertSeoSetting({ data: form });
      onSuccess();
    } catch (error) {
      setError(errorMessage(error, "Failed to save SEO settings"));
    }

    setSaving(false);
  }

  const paths =
    form.path && !SEO_PATH_OPTIONS.includes(form.path)
      ? [form.path, ...SEO_PATH_OPTIONS]
      : SEO_PATH_OPTIONS;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">SEO score</p>
            <p className="mt-1 text-sm text-gray-600">Rank Math-style on-page checks</p>
          </div>
          <span
            className={`text-2xl font-semibold ${
              audit.score >= 80
                ? "text-green-700"
                : audit.score >= 60
                  ? "text-amber-700"
                  : "text-red-700"
            }`}
          >
            {audit.score}
            <span className="text-sm text-gray-500">/100</span>
          </span>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {audit.checks.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-2 rounded border border-gray-200 bg-white p-2.5"
            >
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                  item.status === "pass"
                    ? "bg-green-100 text-green-700"
                    : item.status === "warn"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {item.status === "pass" ? "OK" : item.status === "warn" ? "CHECK" : "FIX"}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium">{item.label}</p>
                <p className="text-[11px] text-gray-500">{item.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-medium uppercase text-gray-500">Page</span>
          <select
            value={form.path}
            onChange={(event) => set("path", event.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            required
          >
            <option value="">Choose a page…</option>
            {paths.map((path) => (
              <option key={path} value={path}>
                {path}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium uppercase text-gray-500">
            Or enter a custom path
          </span>
          <input
            value={form.path}
            onChange={(event) => set("path", event.target.value)}
            placeholder="/custom-page"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            required
          />
        </label>
      </div>

      <Field label="Meta title" hint="Recommended 50–60 characters.">
        <input
          value={form.title}
          onChange={(event) => set("title", event.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
        />
      </Field>

      <Field label="Meta description" hint="Recommended 140–160 characters.">
        <textarea
          value={form.description}
          onChange={(event) => set("description", event.target.value)}
          rows={3}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
        />
      </Field>

      <Field label="Keywords" hint="Comma separated. Low impact in Google, useful elsewhere.">
        <input
          value={form.keywords}
          onChange={(event) => set("keywords", event.target.value)}
          placeholder="engineered wood flooring, oak flooring, free samples"
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Open Graph title" hint="Leave blank to use meta title.">
          <input
            value={form.ogTitle}
            onChange={(event) => set("ogTitle", event.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </Field>
        <Field label="Open Graph image" hint="Example: /images/cat-engineered.jpg">
          <input
            value={form.ogImage}
            onChange={(event) => set("ogImage", event.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </Field>
      </div>

      <Field label="Open Graph description" hint="Leave blank to use meta description.">
        <textarea
          value={form.ogDescription}
          onChange={(event) => set("ogDescription", event.target.value)}
          rows={2}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Canonical URL" hint="Leave blank to use the page path.">
          <input
            value={form.canonical}
            onChange={(event) => set("canonical", event.target.value)}
            placeholder="/engineered-wood"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </Field>
        <Field label="Robots">
          <select
            value={form.robots}
            onChange={(event) => set("robots", event.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="index,follow">index, follow</option>
            <option value="noindex,follow">noindex, follow</option>
            <option value="index,nofollow">index, nofollow</option>
            <option value="noindex,nofollow">noindex, nofollow</option>
          </select>
        </Field>
      </div>

      <Field label="JSON-LD structured data" hint="Optional. Must be valid JSON.">
        <textarea
          value={form.schemaJson}
          onChange={(event) => set("schemaJson", event.target.value)}
          rows={8}
          placeholder={'{ "@context": "https://schema.org", "@type": "LocalBusiness" }'}
          className="w-full rounded border border-gray-300 px-3 py-2 font-mono text-xs"
        />
      </Field>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded bg-foreground px-5 py-2.5 text-sm font-semibold text-white hover:bg-foreground/90 disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save SEO settings"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-gray-300 px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
        >
          Clear
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium uppercase text-gray-500">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-gray-400">{hint}</span>}
    </label>
  );
}
