// src/app/admin/page.tsx
//
// Admin dashboard PLACEHOLDER. No login and no real data editing yet —
// just a shell showing where Phase 2 features will live.

import AdminShell from "@/components/AdminShell";
import { getAllRecords } from "@/data/fakeVerificationData";
import { BadgeCheck, Boxes, CalendarDays } from "lucide-react";
import styles from "./admin.module.css";

export default function AdminDashboardPage() {
  const records = getAllRecords();

  return (
    <AdminShell title="Dashboard">
      <p className={styles.intro}>
        Overview of your verification records. The numbers below are read from
        the fake data file.
      </p>

      <div className={styles.metrics}>
        <div className={`card ${styles.metric}`}>
          <span className={styles.metricIcon} aria-hidden="true">
            <Boxes size={18} strokeWidth={1.8} />
          </span>
          <p className={`eyebrow ${styles.metricLabel}`}>
            Total Items
          </p>
          <p className={styles.metricValue}>{records.length}</p>
        </div>
        <div className={`card ${styles.metric}`}>
          <span className={styles.metricIcon} aria-hidden="true">
            <BadgeCheck size={18} strokeWidth={1.8} />
          </span>
          <p className={`eyebrow ${styles.metricLabel}`}>
            Verified
          </p>
          <p className={styles.metricValue}>
            {records.filter((r) => r.verified).length}
          </p>
        </div>
        <div className={`card ${styles.metric}`}>
          <span className={styles.metricIcon} aria-hidden="true">
            <CalendarDays size={18} strokeWidth={1.8} />
          </span>
          <p className={`eyebrow ${styles.metricLabel}`}>
            Events
          </p>
          <p className={styles.metricValue}>
            {new Set(records.map((r) => r.provenance.event)).size}
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
