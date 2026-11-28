"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AdminSeoForm } from "@/components/AdminSeoForm";
import { deleteSeoSetting, listSeoSettings } from "@/lib/api/seo.functions";
import type { SeoSetting } from "@/lib/seo-types";

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export default function AdminSeoPage() {
  const [settings, setSettings] = useState<SeoSetting[]>([]);
  const [selected, setSelected] = useState<SeoSetting | undefined>(undefined);
  const [editorKey, setEditorKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      setSettings(await listSeoSettings());
    } catch (error) {
      setError(errorMessage(error, "Failed to load SEO settings"));
    }
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  function startNew() {
    setSelected(undefined);
    setEditorKey((key) => key + 1);
  }

  function edit(setting: SeoSetting) {
    setSelected(setting);
    setEditorKey((key) => key + 1);
  }

  async function remove(path: string) {
    if (!confirm(`Delete SEO override for "${path}"?`)) return;
    await deleteSeoSetting({ data: { path } });
    if (selected?.path === path) startNew();
    await load();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-serif text-2xl font-semibold sm:text-3xl">SEO Settings</h1>
            <p className="mt-1 text-sm text-gray-500">
              Override meta tags, structured data and on-page SEO checks for any page.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin"
              className="rounded border border-gray-300 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
            >
              Dashboard
            </Link>
            <button
              onClick={startNew}
              className="rounded bg-foreground px-5 py-2.5 text-sm font-semibold text-white hover:bg-foreground/90"
            >
              New override
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Existing overrides
            </h2>
            {loading ? (
              <p className="text-sm text-gray-400">Loading…</p>
            ) : settings.length === 0 ? (
              <p className="text-sm text-gray-400">No overrides yet.</p>
            ) : (
              <div className="space-y-1">
                {settings.map((setting) => (
                  <div
                    key={setting.id}
                    className={`flex items-center justify-between gap-2 rounded px-2 py-2 text-sm ${
                      selected?.path === setting.path ? "bg-gray-100" : "hover:bg-gray-50"
                    }`}
                  >
                    <button
                      onClick={() => edit(setting)}
                      className="min-w-0 flex-1 truncate text-left font-mono text-xs text-blue-700 hover:underline"
                    >
                      {setting.path}
                    </button>
                    <button
                      onClick={() => void remove(setting.path)}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </aside>

          <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-5 font-serif text-xl font-semibold">
              {selected ? `Edit ${selected.path}` : "Add SEO override"}
            </h2>
            <AdminSeoForm
              key={editorKey}
              initial={selected}
              onSuccess={() => void load()}
              onCancel={startNew}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
