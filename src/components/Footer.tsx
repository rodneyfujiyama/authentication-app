// src/components/Footer.tsx
//
// Simple footer shown at the bottom of pages. Server component.

import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>{year} Authentication App. Demo data only.</span>
        <span className={styles.links}>
          <span>Verification</span>
          <span>Provenance</span>
          <span>Support</span>
        </span>
      </div>
    </footer>
  );
}
