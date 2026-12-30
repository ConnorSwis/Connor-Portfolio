import type { ReactNode } from "react";
import { useLatestCommitDate } from "../hooks/useLatestCommitDate";
import { MenuBar } from "./MenuBar";

type DesktopProps = {
  currentSection?: string;
  children: ReactNode;
};

export function Desktop({ currentSection, children }: DesktopProps) {
  const lastUpdated = useLatestCommitDate();

  return (
    <>
      <button
        className="skip-link btn"
        onClick={() => document.getElementById("content")?.focus()}
        type="button"
      >
        Skip to content
      </button>
      <MenuBar currentSection={currentSection} />
      <main className="desktop" id="content" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <span>Connor Swislow, {new Date().getFullYear()}</span>
        {lastUpdated && <span>Last updated {lastUpdated}</span>}
      </footer>
    </>
  );
}
