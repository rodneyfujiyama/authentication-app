// src/components/MediaGallery.tsx
//
// "Witnessed Signing Media" section: a grid of fake photo cards, each with
// a placeholder image and a caption. Rendered with map() over the media
// array from the record.

import { MediaItem } from "@/types/verification";
import { Camera, Image as ImageIcon } from "lucide-react";
import styles from "./MediaGallery.module.css";

interface MediaGalleryProps {
  media: MediaItem[];
}

export default function MediaGallery({ media }: MediaGalleryProps) {
  return (
    <section className="card">
      <div className={styles.header}>
        <Camera size={16} strokeWidth={1.8} aria-hidden="true" />
        <p className="eyebrow">Witnessed Signing Media</p>
      </div>

      <div className={styles.grid}>
        {media.map((item) => (
          <figure className={styles.card} key={item.id}>
            <div
              className={`${styles.thumb} ${
                item.imageSrc ? styles.withPhoto : ""
              }`}
            >
              {item.imageSrc ? (
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.caption}
                  className={styles.photo}
                />
              ) : (
                <>
                  <ImageIcon size={24} strokeWidth={1.6} aria-hidden="true" />
                  <span>{item.placeholderLabel}</span>
                </>
              )}
            </div>
            <figcaption className={styles.caption}>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
