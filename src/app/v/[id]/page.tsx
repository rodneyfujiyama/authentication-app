// src/app/v/[id]/page.tsx
//
// The public verification page. Next.js reads the [id] from the URL
// (e.g. /v/106494282) and passes it in `params`. We look the record up in
// the fake data. If it exists, we render the full verification view; if
// not, we show a simple "Item not found" message.
//
// This is a SERVER component — it just reads data and renders. Only the
// copy button (UniqueIdCard) needs to be a client component.

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VerifiedBadge from "@/components/VerifiedBadge";
import ItemHero from "@/components/ItemHero";
import ProvenanceRecord from "@/components/ProvenanceRecord";
import MediaGallery from "@/components/MediaGallery";
import UniqueIdCard from "@/components/UniqueIdCard";
import { getRecordById } from "@/data/fakeVerificationData";
import styles from "../verify.module.css";

interface VerifyPageProps {
  params: { id: string };
}

export default function VerifyPage({ params }: VerifyPageProps) {
  const record = getRecordById(params.id);

  // ---- Not found state ------------------------------------------------
  if (!record) {
    return (
      <>
        <Header />
        <main className={`container ${styles.main}`}>
          <div className={`card ${styles.notFound}`}>
            <h1 className={styles.notFoundTitle}>Item not found</h1>
            <p className={styles.notFoundText}>
              We couldn&apos;t find a verification record for ID{" "}
              <span className="mono">{params.id}</span>.
            </p>
            <Link href="/" className={styles.homeLink}>
              <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // ---- Verified item view --------------------------------------------
  return (
    <>
      <Header />

      <main className={`container ${styles.main}`}>
        <div className={styles.stack}>
          <div>
            <p className={styles.viewing}>Verification ID {record.id}</p>
            <VerifiedBadge verified={record.verified} />
          </div>

          <ItemHero
            person={record.person}
            organization={record.organization}
            uniformNumber={record.uniformNumber}
            itemImageLabel={record.itemImageLabel}
            itemImageSrc={record.itemImageSrc}
            itemImageAlt={record.itemImageAlt}
          />

          <ProvenanceRecord provenance={record.provenance} />

          <MediaGallery media={record.media} />

          <UniqueIdCard uniqueId={record.id} />
        </div>
      </main>

      <Footer />
    </>
  );
}
