// src/components/UniqueIdCard.tsx
//
// "Unique ID" section with a copy-to-clipboard button. This is the only
// interactive component, so it's a CLIENT component ("use client"). Server
// components can't use browser APIs like the clipboard or React state.

"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./UniqueIdCard.module.css";

interface UniqueIdCardProps {
  uniqueId: string;
}

export default function UniqueIdCard({ uniqueId }: UniqueIdCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(uniqueId);
      setCopied(true);
      // Reset the label back to "Copy ID" after a moment.
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can fail (e.g. insecure context). Fail quietly.
      setCopied(false);
    }
  }

  return (
    <section className="card">
      <div className={styles.wrap}>
        <div className={styles.left}>
          <p className={`eyebrow ${styles.eyebrow}`}>Unique ID</p>
          <p className={`${styles.id} mono`}>{uniqueId}</p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`${styles.button} ${copied ? styles.copied : ""}`}
          aria-live="polite"
        >
          {copied ? (
            <>
              <Check size={16} strokeWidth={1.9} aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy size={16} strokeWidth={1.9} aria-hidden="true" />
              Copy ID
            </>
          )}
        </button>
      </div>
    </section>
  );
}
