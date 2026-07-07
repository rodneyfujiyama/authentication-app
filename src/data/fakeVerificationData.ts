// src/data/fakeVerificationData.ts
//
// Fake, in-memory data for Phase 1. No database yet — just an array.
// The public verification page looks records up by `id`.
//
// When you add a real backend later, you can replace `getRecordById` and
// `getAllRecords` with database/API calls and the components won't need to
// change, because they only depend on the types in ../types/verification.

import { VerificationRecord } from "@/types/verification";

export const verificationRecords: VerificationRecord[] = [
  {
    id: "106494282",
    verified: true,
    person: "LeBron James",
    organization: "Private Legends Signing",
    uniformNumber: "23",
    itemImageLabel: "Signed Basketball Jersey",
    itemImageSrc: "/media/lebron-james-signed-jersey.jpg",
    itemImageAlt: "Signed yellow LeBron James number 23 basketball jersey hanging on a wall",
    provenance: {
      description:
        "This LeBron James jersey was witnessed and recorded as part of an authenticated signing event.",
      event: "Los Angeles Private Signing 2026",
      date: "June 12, 2026",
      location: "Los Angeles, CA",
      itemType: "Jersey",
      eventCode: "LBJ-2026",
      batchId: "LBJ-260612-JERS-001",
    },
    media: [
      {
        id: "m1",
        caption: "LeBron James signing the jersey",
        placeholderLabel: "Signing Photo",
        imageSrc: "/media/lebron-james-signing.jpg",
        imageAlt: "LeBron James signing a red basketball jersey at a private signing table",
      },
      {
        id: "m2",
        caption: "Signed jersey with signature and authentication label",
        placeholderLabel: "Verification",
        imageSrc: "/media/lebron-james-signed-jersey.jpg",
        imageAlt: "Back of a yellow LeBron James number 23 jersey with a signature and authentication label",
      },
      {
        id: "m3",
        caption: "Close-up of the signature and label",
        placeholderLabel: "Label Applied",
      },
    ],
  },
  {
    id: "884201736",
    verified: true,
    person: "LeBron James",
    organization: "Private Legends Signing",
    uniformNumber: "23",
    itemImageLabel: "Signed 8 x 10 Photo",
    provenance: {
      description:
        "This LeBron James photo was witnessed and recorded as part of an authenticated signing event.",
      event: "Los Angeles Private Signing 2026",
      date: "June 12, 2026",
      location: "Los Angeles, CA",
      itemType: "Photo",
      eventCode: "LBJ-2026",
      batchId: "LBJ-260612-PHOT-002",
    },
    media: [
      {
        id: "m1",
        caption: "LeBron James signing the photo",
        placeholderLabel: "Signing Photo",
      },
      {
        id: "m2",
        caption: "Signed photo with tamper-evident label",
        placeholderLabel: "Verification",
      },
    ],
  },
  {
    id: "550119043",
    verified: true,
    person: "LeBron James",
    organization: "Private Legends Signing",
    uniformNumber: "23",
    itemImageLabel: "Signed Basketball",
    provenance: {
      description:
        "This LeBron James basketball was witnessed and recorded as part of an authenticated signing event.",
      event: "Los Angeles Private Signing 2026",
      date: "June 12, 2026",
      location: "Los Angeles, CA",
      itemType: "Basketball",
      eventCode: "LBJ-2026",
      batchId: "LBJ-260612-BALL-003",
    },
    media: [
      {
        id: "m1",
        caption: "LeBron James signing the basketball",
        placeholderLabel: "Signing Photo",
      },
      {
        id: "m2",
        caption: "Basketball verification photo",
        placeholderLabel: "Verification",
      },
      {
        id: "m3",
        caption: "Close-up of the signature",
        placeholderLabel: "Signature",
      },
    ],
  },
];

// Look up a single record by its ID. Returns undefined if not found,
// which the page uses to show the "Item not found" message.
export function getRecordById(id: string): VerificationRecord | undefined {
  return verificationRecords.find((record) => record.id === id);
}

// Return every record (handy for the admin items placeholder list).
export function getAllRecords(): VerificationRecord[] {
  return verificationRecords;
}
