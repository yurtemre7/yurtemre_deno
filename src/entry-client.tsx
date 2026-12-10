import "./assets/styles.css";
import { hydrate } from "preact";
import { App, type AppProps } from "./App.tsx";

function readInitialData(): AppProps {
  const el = document.getElementById("__INITIAL_DATA__");
  if (el?.textContent) {
    try {
      return JSON.parse(el.textContent) as AppProps;
    } catch {
      // Fall back to browser values below
    }
  }
  return {
    pathname: globalThis.location?.pathname || "/",
    language: document.documentElement.lang || "en",
    nowMs: Date.now(),
  };
}

const root = document.getElementById("app");
if (root) {
  hydrate(<App {...readInitialData()} />, root);
}
