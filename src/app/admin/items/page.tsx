// src/app/admin/items/page.tsx
//
// Admin items PLACEHOLDER. Lists the fake records in a simple table with a
// link to each public verification page. No editing/creating yet — that's
// Phase 2.

import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import { getAllRecords } from "@/data/fakeVerificationData";
import { ExternalLink } from "lucide-react";
import styles from "./items.module.css";

export default function AdminItemsPage() {
  const records = getAllRecords();

  return (
    <AdminShell title="Items">
      <p className={styles.intro}>
        All verification records from the fake data file. In Phase 2 these
        rows become editable and you&apos;ll be able to create new ones.
      </p>

      <div className={`card ${styles.tableCard}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Person</th>
              <th>Event</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td className="mono">
                  {record.id}
                </td>
                <td>{record.person}</td>
                <td className={styles.muted}>{record.provenance.event}</td>
                <td>
                  <Link href={`/v/${record.id}`} className={styles.viewLink}>
                    View public page
                    <ExternalLink
                      size={14}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
