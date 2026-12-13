"use client";

import React, { useState } from "react";
import { Link2, Check } from "lucide-react";

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 px-4 py-2 border border-stone text-xs tracking-[0.14em] uppercase text-ink hover:border-bronze hover:text-bronze transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-olive" />
          <span>Link copied</span>
        </>
      ) : (
        <>
          <Link2 className="w-3.5 h-3.5" />
          <span>Share / Copy link</span>
        </>
      )}
    </button>
  );
}
