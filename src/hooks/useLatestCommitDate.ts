import { useEffect, useState } from "react";

const GITHUB_COMMITS_ENDPOINT =
  "https://api.github.com/repos/ConnorSwis/Connor-Portfolio/commits/master";
const STORAGE_KEY = "portfolio-latest-commit-date-v1";

let latestCommitDatePromise: Promise<string | null> | null = null;

const formatCommitDate = (isoDate: string | null): string | null => {
  const date = new Date(isoDate ?? "");

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    timeZone: "America/New_York",
    year: "numeric",
  }).format(date);
};

// localStorage can throw (private mode, blocked storage), so guard both ways.
const readCachedCommitDate = (): string | null => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const persistCommitDate = (isoDate: string): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, isoDate);
  } catch {
    // Caching is optional.
  }
};

const fetchLatestCommitDate = async (): Promise<string | null> => {
  if (!latestCommitDatePromise) {
    latestCommitDatePromise = fetch(GITHUB_COMMITS_ENDPOINT, {
      headers: {
        Accept: "application/vnd.github+json",
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(
            `Failed to load latest commit date (${response.status})`,
          );
        }

        const data = (await response.json()) as {
          commit?: { committer?: { date?: string } };
        };

        return data.commit?.committer?.date ?? null;
      })
      .catch(() => null);
  }

  return latestCommitDatePromise;
};

export const useLatestCommitDate = (): string | null => {
  const [commitDateText, setCommitDateText] = useState<string | null>(() =>
    formatCommitDate(readCachedCommitDate()),
  );

  useEffect(() => {
    let isActive = true;

    void fetchLatestCommitDate().then((commitDate) => {
      if (!isActive || !commitDate) {
        return;
      }

      persistCommitDate(commitDate);
      setCommitDateText(formatCommitDate(commitDate));
    });

    return () => {
      isActive = false;
    };
  }, []);

  return commitDateText;
};
