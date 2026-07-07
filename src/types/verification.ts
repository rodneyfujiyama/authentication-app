// src/types/verification.ts
//
// Central place for the shapes of our data. Every component and the fake
// data file import from here, so if the "database" ever becomes real, the
// rest of the app keeps working as long as these types are honored.

// One photo/video card shown in the "Witnessed Signing Media" section.
export interface MediaItem {
  id: string;
  caption: string;
  placeholderLabel: string;
  imageSrc?: string;
  imageAlt?: string;
}

// The provenance record: the "paper trail" for a signed item.
export interface Provenance {
  description: string;
  event: string;
  date: string;
  location: string;
  itemType: string;
  eventCode: string;
  batchId: string;
}

// A single verified collectible. `id` is what appears in the URL /v/[id].
export interface VerificationRecord {
  id: string;
  verified: boolean;
  person: string;
  organization: string;
  uniformNumber: string;
  itemImageLabel: string; // placeholder text for the main collectible image
  itemImageSrc?: string;
  itemImageAlt?: string;
  provenance: Provenance;
  media: MediaItem[];
}
