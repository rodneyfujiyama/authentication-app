// src/components/VerifiedBadge.tsx
//
// The big green "Autograph Verified" card at the top of the verification
// page. Takes a `verified` boolean so it can also show a failed state.

import styles from "./VerifiedBadge.module.css";
import { BadgeCheck, ShieldAlert } from "lucide-react";

interface VerifiedBadgeProps {
  verified: boolean;
}

export default function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) {
    return (
      <div className={`${styles.badge} ${styles.badgeFail}`}>
        <span className={`${styles.seal} ${styles.sealFail}`} aria-hidden="true">
          <ShieldAlert size={28} strokeWidth={1.7} />
        </span>
        <span className={styles.text}>
          <span className={`${styles.title} ${styles.titleFail}`}>
            Not Verified
          </span>
          <span className={`${styles.subtitle} ${styles.subtitleFail}`}>
            This item could not be authenticated.
          </span>
        </span>
      </div>
    );
  }

  return (
    <div className={styles.badge}>
      <span className={styles.seal} aria-hidden="true">
        <BadgeCheck size={30} strokeWidth={1.7} />
      </span>
      <span className={styles.text}>
        <span className={styles.title}>Autograph Verified</span>
        <span className={styles.subtitle}>This item is authentic.</span>
      </span>
    </div>
  );
}
