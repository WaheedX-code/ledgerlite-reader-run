"use client";

import { useState, useEffect } from "react";

export default function ApiKeySettingsPage() {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/account/api-key", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load API key status");
        return res.json();
      })
      .then((data) => setHasKey(Boolean(data.hasApiKey)))
      .catch((error) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setError("Could not load API key status.");
      });

    return () => controller.abort();
  }, []);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/account/api-key", { method: "POST" });
      if (!res.ok) throw new Error("Failed to generate key");
      const data = await res.json();
      if (typeof data.apiKey !== "string") {
        throw new Error("Failed to generate key");
      }
      setGeneratedKey(data.apiKey);
      setHasKey(true);
    } catch {
      setError("Something went wrong generating your key. Try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRevoke() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/account/api-key", { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to revoke key");
      setHasKey(false);
      setGeneratedKey(null);
    } catch {
      setError("Something went wrong revoking your key. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-semibold mb-2">
        Integration API key
      </h1>
      <p className="text-sm text-ink/70 mb-6">
        Use this key to connect an external accounting tool to your
        LedgerLite invoices via the public API.
      </p>

      <div className="rounded border border-amber/40 bg-amber/5 p-4 mb-6 text-sm">
        <strong className="block mb-1">How your key is stored:</strong>
        Your key is stored as a SHA-256 hash, never in plaintext. The raw
        key is shown exactly once, when you generate it - copy it then, it
        cannot be viewed again. Keys carry no scope metadata yet. Note: the public API lookup
        fix lands in Project 3, so a key generated here will not
        authenticate against the public API until then.
      </div>

      {error && (
        <div role="alert" className="rounded border border-red-400/40 bg-red-50 p-3 mb-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {generatedKey && (
        <div className="rounded border border-rule bg-paper p-4 mb-6">
          <p className="text-sm font-medium mb-2">
            Your new key (shown once - copy it now, it cannot be viewed
            again):
          </p>
          <code className="block break-all rounded bg-ink/5 p-3 font-mono text-xs">
            {generatedKey}
          </code>
        </div>
      )}

      {hasKey === null && (
        <p className="text-sm text-ink/50">Checking your key status...</p>
      )}

      {hasKey === true && !generatedKey && (
        <div>
          <p className="text-sm text-ink/70 mb-4">
            You have an active API key. Generating a new one will
            immediately invalidate the current one.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="btn-primary"
            >
              {loading ? "Generating..." : "Regenerate key"}
            </button>
            <button
              type="button"
              onClick={handleRevoke}
              disabled={loading}
              className="rounded border border-rule px-4 py-2 text-sm hover:bg-ink/5"
            >
              {loading ? "Revoking..." : "Revoke key"}
            </button>
          </div>
        </div>
      )}

      {hasKey === false && (
        <button type="button" onClick={handleGenerate} disabled={loading} className="btn-primary">
          {loading ? "Generating..." : "Generate API key"}
        </button>
      )}
    </div>
  );
}

