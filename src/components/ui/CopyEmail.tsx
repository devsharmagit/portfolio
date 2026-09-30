"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";

export default function CopyEmail({ className = "btn-ghost" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied to clipboard" : site.email}
    </button>
  );
}
