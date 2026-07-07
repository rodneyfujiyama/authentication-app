// src/app/page.tsx
//
// Home page ("/"). A simple marketing/landing intro with links to a few
// sample verification pages so you can click straight into /v/[id].

import Link from "next/link";
import { ArrowRight, BadgeCheck, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VerificationSearch from "@/components/VerificationSearch";
import { getAllRecords } from "@/data/fakeVerificationData";
import styles from "./home.module.css";

export default function HomePage() {
  const records = getAllRecords();

  return (
    <>
      <Header />

      <main className={`container ${styles.main}`}>
        <section className={styles.hero}>
          <span className={styles.badgeRow}>
            <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
            Private-client verification
          </span>

          <h1 className={styles.title}>Proof that a signature is real.</h1>
          <p className={styles.subtitle}>
            Every item signed at a partner event gets a permanent record: who
            signed it, where, and the photos that prove it. Scan the code on
            your collectible or open a verification link below.
          </p>

          <VerificationSearch />

          <div className={styles.tryPanel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelIcon} aria-hidden="true">
                <BadgeCheck size={18} strokeWidth={1.8} />
              </span>
              <p className={styles.tryLabel}>Sample verification records</p>
            </div>
            <ul className={styles.sampleList}>
              {records.map((record) => (
                <li key={record.id}>
                  <Link
                    href={`/v/${record.id}`}
                    className={styles.sampleLink}
                  >
                    <span>
                      <span className={styles.sampleName}>
                        {record.person}
                      </span>
                      <span className={styles.sampleId}>ID {record.id}</span>
                    </span>
                    <span className={styles.arrow}>
                      Verify
                      <ArrowRight
                        size={15}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
