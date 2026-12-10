import FujiBG from "./islands/FujiBg.tsx";
import Home from "./routes/index.tsx";
import SonoraKMP from "./routes/sonorakmp.tsx";
import Paren from "./routes/paren.tsx";
import SteelMouse from "./routes/steelmouse.tsx";
import FastingPage from "./routes/fasting.tsx";
import Impressum from "./routes/impressum.tsx";
import Datenschutz from "./routes/datenschutz.tsx";
import ErrorPage from "./routes/_error.tsx";

export interface AppProps {
  pathname: string;
  language: string;
  nowMs: number;
}

export function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname || "/";
}

export function isKnownRoute(pathname: string): boolean {
  const normalized = normalizePathname(pathname);
  return (
    normalized === "/" ||
    normalized === "/sonorakmp" ||
    normalized === "/paren" ||
    normalized === "/steelmouse" ||
    normalized === "/fasting" ||
    normalized === "/impressum" ||
    normalized === "/datenschutz"
  );
}

function RouteContent({ pathname, language, nowMs }: AppProps) {
  switch (normalizePathname(pathname)) {
    case "/":
      return <Home language={language} />;
    case "/sonorakmp":
      return <SonoraKMP />;
    case "/paren":
      return <Paren />;
    case "/steelmouse":
      return <SteelMouse />;
    case "/fasting":
      return <FastingPage nowMs={nowMs} />;
    case "/impressum":
      return <Impressum />;
    case "/datenschutz":
      return <Datenschutz />;
    default:
      return <ErrorPage status={404} />;
  }
}

export function App({ pathname, language, nowMs }: AppProps) {
  const currentYear = new Date(nowMs).getFullYear();

  return (
    <>
      <FujiBG />
      <RouteContent pathname={pathname} language={language} nowMs={nowMs} />
      {/* Footer */}
      <footer className="md:py-8 p-2">
        <div className="container mx-auto px-4 flex flex-col items-center space-y-6">
          {/* Mixed Contact Links */}
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="mailto:yurtemre7@icloud.com"
              className="text-lg transition-colors"
            >
              {" "}yurtemre7@icloud.com
            </a>
            <a
              href="https://github.com/yurtemre7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yurtemre"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://t.me/emredev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg transition-colors"
            >
              Telegram
            </a>
            <a
              href="/sonorakmp"
              target="_self"
              rel="noopener noreferrer"
              className="text-lg transition-colors"
            >
              SonoraKMP
            </a>
            <a
              href="/paren"
              target="_self"
              rel="noopener noreferrer"
              className="text-lg transition-colors"
            >
              Par円
            </a>
            <a
              href="/steelmouse"
              target="_self"
              rel="noopener noreferrer"
              className="text-lg transition-colors"
            >
              SteelMouse
            </a>
            <a
              href="/fasting"
              target="_self"
              rel="noopener noreferrer"
              className="text-lg transition-colors"
            >
              Fasting
            </a>
          </div>
          {/* Impressum, Datenschutz, and Copyright */}
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <a
              href="/impressum"
              className="text-xs md:text-sm transition-colors"
            >
              Impressum
            </a>
            <a
              href="/datenschutz"
              className="text-xs md:text-sm transition-colors"
            >
              Datenschutzerklärung
            </a>
            <a
              href="https://pixabay.com/de/photos/berg-fuji-tanuki-see-571387/"
              className="text-xs md:text-sm transition-colors"
            >
              berg-fuji-tanuki-see
            </a>
            <a
              href="https://commons.wikimedia.org/wiki/File:Istanbul_asv2021-10_img15_Y%C4%B1ld%C4%B1z_Hamidiye_Mosque.jpg#/media/Datei:Istanbul_asv2021-10_img15_Y%C4%B1ld%C4%B1z_Hamidiye_Mosque.jpg"
              className="text-xs md:text-sm transition-colors"
            >
              Hamidiye Mosque
            </a>
          </div>
          <p className="text-xs md:text-sm">
            Emre Yurtseven © 2020 - {currentYear}
          </p>
        </div>
      </footer>
    </>
  );
}
