// src/components/AdminShell.tsx
//
// A shared layout wrapper for the (placeholder) admin pages: a sidebar with
// navigation plus a content area. No real auth yet — Phase 2 will guard this.

import Link from "next/link";
import {
  LayoutDashboard,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import styles from "./AdminShell.module.css";

interface AdminShellProps {
  title: string;
  children: React.ReactNode;
}

export default function AdminShell({ title, children }: AdminShellProps) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            <ShieldCheck size={17} strokeWidth={1.8} />
          </span>
          Authentication App
        </Link>

        <nav className={styles.nav}>
          <Link href="/admin" className={styles.navLink}>
            <LayoutDashboard size={16} strokeWidth={1.8} aria-hidden="true" />
            Dashboard
          </Link>
          <Link href="/admin/items" className={styles.navLink}>
            <PackageCheck size={16} strokeWidth={1.8} aria-hidden="true" />
            Items
          </Link>
        </nav>
      </aside>

      <main className={styles.content}>
        <span className={styles.badge}>
          <LockKeyhole size={13} strokeWidth={1.8} aria-hidden="true" />
          Prototype mode
        </span>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </main>
    </div>
  );
}
