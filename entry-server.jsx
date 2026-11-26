import { renderToString } from "react-dom/server";
import { App } from "./components/app.jsx";

export { getRoutes, NOT_FOUND_ROUTE, LEGACY_REDIRECTS } from "./data/routes.js";
export { buildHead } from "./seo/head.js";

export function render(route) {
  return renderToString(<App route={route} />);
}
