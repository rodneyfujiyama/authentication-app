// src/components/Header.tsx
//
// Top header with the "Authentication App" brand mark. Server component (no
// interactivity needed). Reused on every page.

import Link from "next/link";
import { Home, LayoutDashboard, ShieldCheck } from "lucide-react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            <ShieldCheck size={17} strokeWidth={1.8} />
          </span>
          Authentication App
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            <Home size={15} strokeWidth={1.8} aria-hidden="true" />
            Home
          </Link>
          <Link href="/admin" className={styles.navLink}>
            <LayoutDashboard size={15} strokeWidth={1.8} aria-hidden="true" />
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
