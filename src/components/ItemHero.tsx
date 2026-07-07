// src/components/ItemHero.tsx
//
// Main item section: the collectible image placeholder plus the signer's
// name, organization, and uniform number.

import styles from "./ItemHero.module.css";
import { Building2, Hash, Image as ImageIcon } from "lucide-react";

interface ItemHeroProps {
  person: string;
  organization: string;
  uniformNumber: string;
  itemImageLabel: string;
  itemImageSrc?: string;
  itemImageAlt?: string;
}

export default function ItemHero({
  person,
  organization,
  uniformNumber,
  itemImageLabel,
  itemImageSrc,
  itemImageAlt,
}: ItemHeroProps) {
  return (
    <section className={`card ${styles.hero}`}>
      <div
        className={`${styles.imagePlaceholder} ${
          itemImageSrc ? styles.withPhoto : ""
        }`}
      >
        {itemImageSrc ? (
          <img
            src={itemImageSrc}
            alt={itemImageAlt ?? itemImageLabel}
            className={styles.photo}
          />
        ) : (
          <>
            <ImageIcon size={28} strokeWidth={1.6} aria-hidden="true" />
            <span>{itemImageLabel}</span>
          </>
        )}
      </div>

      <div className={styles.details}>
        <h2 className={styles.name}>{person}</h2>
        <p className={styles.org}>{organization}</p>

        <div className={styles.meta}>
          <span className={styles.chip}>
            <Hash size={14} strokeWidth={1.8} aria-hidden="true" />
            <span className={styles.chipLabel}>Uniform</span>
            {uniformNumber}
          </span>
          <span className={styles.chip}>
            <Building2 size={14} strokeWidth={1.8} aria-hidden="true" />
            <span className={styles.chipLabel}>Organization</span>
            {organization}
          </span>
        </div>
      </div>
    </section>
  );
}
