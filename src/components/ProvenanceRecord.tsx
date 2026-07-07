// src/components/ProvenanceRecord.tsx
//
// Provenance section: a short description followed by a table of details
// (event, date, location, etc). Rows are built into an array and rendered
// with map() so the layout stays consistent and easy to extend.

import { Provenance } from "@/types/verification";
import {
  Barcode,
  CalendarDays,
  FileStack,
  MapPin,
  PackageCheck,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import styles from "./ProvenanceRecord.module.css";

interface ProvenanceRecordProps {
  provenance: Provenance;
}

export default function ProvenanceRecord({
  provenance,
}: ProvenanceRecordProps) {
  // Each row has a label, a value, and whether it should use the monospace
  // "code" styling (event codes / batch IDs read like official identifiers).
  const rows: {
    label: string;
    value: string;
    Icon: LucideIcon;
    mono?: boolean;
  }[] = [
    { label: "Event", value: provenance.event, Icon: Ticket },
    { label: "Date", value: provenance.date, Icon: CalendarDays },
    { label: "Location", value: provenance.location, Icon: MapPin },
    { label: "Item Type", value: provenance.itemType, Icon: PackageCheck },
    { label: "Event Code", value: provenance.eventCode, Icon: Barcode, mono: true },
    { label: "Batch ID", value: provenance.batchId, Icon: FileStack, mono: true },
  ];

  return (
    <section className={`card ${styles.section}`}>
      <p className="eyebrow">Provenance Record</p>
      <p className={styles.description}>{provenance.description}</p>

      <div className={styles.rows}>
        {rows.map((row) => (
          <div className={styles.row} key={row.label}>
            <span className={styles.label}>
              <row.Icon size={15} strokeWidth={1.8} aria-hidden="true" />
              {row.label}
            </span>
            <span className={`${styles.value} ${row.mono ? "mono" : ""}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
