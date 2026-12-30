import { useEffect, useState, type FormEvent } from "react";
import { guestbookEntries } from "../server/portfolioData";
import type { GuestbookEntry } from "../types/portfolio";

const storageKey = "retro-guestbook-entries-v1";

const isGuestbookEntry = (value: unknown): value is GuestbookEntry => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.handle === "string" && typeof candidate.note === "string"
  );
};

const normalizeStoredGuestbook = (value: unknown): GuestbookEntry[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(isGuestbookEntry)
    .map((entry) => ({
      handle: entry.handle.trim() || "@anonymous",
      note: entry.note.trim(),
    }))
    .filter((entry) => entry.note.length > 0)
    .slice(0, 50);
};

export function Guestbook() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(guestbookEntries);
  const [handle, setHandle] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);

      if (!stored) {
        return;
      }

      const normalized = normalizeStoredGuestbook(JSON.parse(stored));

      if (normalized.length > 0) {
        setEntries(normalized);
      }
    } catch {
      setStatus("Local storage is unavailable in this browser.");
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = handle.trim().replace(/^@+/, "");
    const note = message.trim();

    if (!name || !note) {
      setStatus("Need both a name and a message.");
      return;
    }

    const next = [
      { handle: `@${name.slice(0, 32)}`, note: note.slice(0, 220) },
      ...entries,
    ].slice(0, 50);

    setEntries(next);
    setHandle("");
    setMessage("");

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus("Got it. Saved to this browser.");
    } catch {
      setStatus("Saved, but local storage isn't available.");
    }
  };

  return (
    <div className="guestbook">
      <div>
        <p className="muted">Stored in your browser. Nothing sent anywhere.</p>
        <ul className="guestbook-list">
          {entries.map((entry, index) => (
            <li key={`${entry.handle}-${entry.note}-${index}`}>
              <strong>{entry.handle}</strong> {entry.note}
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            maxLength={32}
            onChange={(event) => setHandle(event.target.value)}
            placeholder="@your_handle_99"
            type="text"
            value={handle}
          />
        </label>
        <label>
          Message
          <textarea
            maxLength={220}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Sign the guestbook..."
            rows={3}
            value={message}
          />
        </label>
        <button className="btn" type="submit">
          Sign guestbook
        </button>
        <p aria-live="polite" className="muted">
          {status}
        </p>
      </form>
    </div>
  );
}
