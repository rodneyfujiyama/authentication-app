"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CircleAlert, LoaderCircle, Search } from "lucide-react";
import styles from "./VerificationSearch.module.css";

type SearchState = "idle" | "loading" | "not-found" | "error";

export default function VerificationSearch() {
  const router = useRouter();
  const [id, setId] = useState("");
  const [searchState, setSearchState] = useState<SearchState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedId = id.trim();

    if (!trimmedId) {
      setSearchState("error");
      return;
    }

    setSearchState("loading");

    try {
      const response = await fetch(
        `/api/records/${encodeURIComponent(trimmedId)}`
      );

      if (response.ok) {
        router.push(`/v/${encodeURIComponent(trimmedId)}`);
        return;
      }

      setSearchState(response.status === 404 ? "not-found" : "error");
    } catch {
      setSearchState("error");
    }
  }

  const message =
    searchState === "not-found"
      ? "No record found for that ID."
      : searchState === "error"
      ? "Enter a valid verification ID."
      : "";

  return (
    <form className={styles.search} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="verification-id">
        Search verification ID
      </label>

      <div className={styles.control}>
        <Search
          className={styles.searchIcon}
          size={18}
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <input
          id="verification-id"
          className={styles.input}
          value={id}
          onChange={(event) => {
            setId(event.target.value);
            if (searchState !== "idle") {
              setSearchState("idle");
            }
          }}
          placeholder="Enter verification ID"
          inputMode="text"
          autoComplete="off"
        />
        <button
          className={styles.button}
          type="submit"
          disabled={searchState === "loading"}
        >
          {searchState === "loading" ? (
            <LoaderCircle
              className={styles.spinner}
              size={16}
              strokeWidth={1.9}
              aria-hidden="true"
            />
          ) : (
            <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
          )}
          Find
        </button>
      </div>

      {message ? (
        <p className={styles.message} role="status">
          <CircleAlert size={14} strokeWidth={1.8} aria-hidden="true" />
          {message}
        </p>
      ) : null}
    </form>
  );
}
