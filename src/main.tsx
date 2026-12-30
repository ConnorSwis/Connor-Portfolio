import React from "react";
import ReactDOM from "react-dom/client";
// Base styles load first so App.css can override them.
import "@fontsource/jersey-15/latin-400.css";
import "./index.css";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary";

const rootFallback = (
  <main
    style={{
      background: "#fffdf6",
      margin: "2rem auto",
      maxWidth: "48rem",
      padding: "1rem",
    }}
  >
    <h1>Temporary Rendering Error</h1>
    <p>The app hit an unexpected issue. Refresh to retry.</p>
  </main>
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary fallback={rootFallback} name="AppRoot">
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
