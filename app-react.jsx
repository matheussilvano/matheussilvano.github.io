import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./components/app.jsx";
import { matchRoute } from "./data/routes.js";
import "./style.css";

const rootElement = document.getElementById("app-root");

if (!rootElement) {
  throw new Error("Elemento #app-root não encontrado.");
}

const route = matchRoute(window.location.pathname);

// Production pages arrive prerendered and are hydrated; `vite dev` serves an empty shell.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, <App route={route} />);
} else {
  createRoot(rootElement).render(<App route={route} />);
}
