export const SUPPORTED_LANGUAGES = ["en", "de", "ja", "tr"] as const;

export function getPreferredLanguage(acceptLanguageHeader: string): string {
  const preferences = acceptLanguageHeader
    .split(",")
    .map((part) => {
      const [tag, q] = part.split(";q=");
      const primary = tag.trim().toLowerCase().split("-")[0];
      const quality = q ? parseFloat(q) : 1.0;
      return { tag: primary, quality: Number.isNaN(quality) ? 0 : quality };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const pref of preferences) {
    if ((SUPPORTED_LANGUAGES as readonly string[]).includes(pref.tag)) {
      return pref.tag;
    }
  }

  return "en";
}

export function resolveLanguage(url: URL, acceptLanguageHeader: string): string {
  const langParam = url.searchParams.get("lang")?.toLowerCase();
  if (langParam && (SUPPORTED_LANGUAGES as readonly string[]).includes(langParam)) {
    return langParam;
  }
  return getPreferredLanguage(acceptLanguageHeader);
}
