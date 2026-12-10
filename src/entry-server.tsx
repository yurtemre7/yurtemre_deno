import { renderToString } from "preact-render-to-string";
import {
  App,
  isKnownRoute,
  normalizePathname,
  type AppProps,
} from "./App.tsx";
import { resolveLanguage } from "./utils/language.ts";
import clientAssets from "./entry-client?assets=client";
import serverAssets from "./entry-server?assets=ssr";

const DESCRIPTION =
  "Portfolio of Emre Yurtseven — mobile & web developer focusing on Flutter, TypeScript and modern front-end development.";
const SONORA_DESCRIPTION =
  "SonoraKMP — a private, offline-first music player for Android built with Kotlin, Jetpack Compose, and Material 3 Expressive.";

function serializeInitialData(data: AppProps): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default {
  fetch(req: Request): Response {
    const url = new URL(req.url);
    const host = req.headers.get("x-forwarded-host") ||
      req.headers.get("host") ||
      url.host ||
      "yurtemre.de";
    const acceptLanguage = req.headers.get("accept-language") || "";
    const language = resolveLanguage(url, acceptLanguage);
    const nowMs = Date.now();
    const normalizedPath = normalizePathname(url.pathname);
    const status = isKnownRoute(normalizedPath) ? 200 : 404;
    const isSonora = normalizedPath === "/sonorakmp";
    const title = isSonora ? `SonoraKMP — ${host}` : host;
    const description = isSonora ? SONORA_DESCRIPTION : DESCRIPTION;

    const initialData: AppProps = {
      pathname: url.pathname,
      language,
      nowMs,
    };

    const assets = clientAssets.merge(serverAssets);

    const html = "<!DOCTYPE html>" +
      renderToString(
        <html lang={language} className="bg-[#272526] text-white">
          <head>
            {/* Character encoding should be first */}
            <meta charSet="utf-8" />

            {/* Viewport and mobile settings */}
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0"
            />
            <meta name="mobile-web-app-capable" content="yes" />
            <meta
              name="apple-mobile-web-app-status-bar-style"
              content="black-translucent"
            />

            {/* Title and description for SEO */}
            <title>{title}</title>
            <meta name="description" content={description} />

            {/* Favicon */}
            <link rel="icon" href="/favicon.ico" />

            {/* Theme and other meta */}
            <meta name="theme-color" content="#121212" />

            {assets.css.map((attr) => (
              <link key={attr.href} rel="stylesheet" {...attr} />
            ))}
            {assets.js.map((attr) => (
              <link key={attr.href} rel="modulepreload" {...attr} />
            ))}
          </head>
          <body className="min-h-screen">
            <div id="app">
              <App {...initialData} />
            </div>
            <script
              id="__INITIAL_DATA__"
              type="application/json"
              dangerouslySetInnerHTML={{
                __html: serializeInitialData(initialData),
              }}
            />
            <script type="module" src={assets.entry} />
          </body>
        </html>,
      );

    return new Response(html, {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  },
};
