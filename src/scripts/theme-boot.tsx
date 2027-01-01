import { type FontKey, fontBootRegistry } from "@/lib/fonts/registry";
import { PREFERENCE_REGISTRY } from "@/lib/preferences/preferences-config";

// Keep this function self-contained. The inline script gets only its source and the registries.
function initializePreferences(registry: typeof PREFERENCE_REGISTRY, fonts: typeof fontBootRegistry) {
  const root = document.documentElement;
  let cookies: string[] | undefined;

  for (const [key, definition] of Object.entries(registry)) {
    let stored: string | null = null;

    try {
      switch (definition.persistence) {
        case "none":
          break;
        case "localStorage":
          stored = window.localStorage.getItem(key);
          break;
        case "client-cookie":
        case "server-cookie": {
          cookies ??= document.cookie.split(/;\s*/);
          const prefix = `${key}=`;
          const cookie = cookies.find((entry) => entry.startsWith(prefix));
          if (cookie) stored = decodeURIComponent(cookie.slice(prefix.length));
          break;
        }
      }
    } catch {
      // Ignore storage errors and use the default value.
    }

    const value = definition.values.find((option) => option === stored) ?? definition.defaultValue;
    root.setAttribute(definition.attribute, value);
  }

  const mode = root.getAttribute(registry.theme_mode.attribute);
  const systemDark = mode === "system" && window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  const dark = mode === "dark" || Boolean(systemDark);

  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";

  const defaultKey = registry.font.defaultValue;
  const selectedKey = root.getAttribute(registry.font.attribute) as FontKey;

  function applyFont(key: FontKey) {
    const font = fonts[key];
    root.style.setProperty("--app-font-sans", `"${font.family}", ${font.fallback}`);
    root.style.setProperty("--app-font-variation-settings", font.variationSettings ?? "normal");
  }

  function loadFont(key: FontKey, onLoaded: () => void = () => undefined) {
    const id = `app-font-stylesheet-${key}`;
    if (document.getElementById(id)) {
      onLoaded();
      return;
    }

    const font = fonts[key];
    const stylesheet = document.createElement("link");
    stylesheet.id = id;
    stylesheet.rel = "stylesheet";
    stylesheet.href = font.stylesheet;
    stylesheet.onload = () => {
      if (!document.fonts?.load) {
        onLoaded();
        return;
      }

      document.fonts.load(`400 1rem "${font.family}"`, "BESbswy").then(onLoaded, onLoaded);
    };
    stylesheet.onerror = onLoaded;
    document.head.appendChild(stylesheet);
  }

  // Keep the default font until the saved font is ready, unless the user has already switched fonts.
  applyFont(defaultKey);
  if (selectedKey !== defaultKey) {
    let ready = false;
    const activate = () => {
      if (ready || root.getAttribute(registry.font.attribute) !== selectedKey) return;
      ready = true;
      applyFont(selectedKey);
    };

    loadFont(selectedKey, activate);
    window.setTimeout(activate, 2000);
  }

  function loadOtherFonts() {
    for (const key of Object.keys(fonts) as FontKey[]) {
      if (key !== defaultKey && key !== selectedKey) loadFont(key);
    }
  }

  function scheduleFontLoading() {
    if (window.requestIdleCallback) {
      window.requestIdleCallback(loadOtherFonts, { timeout: 2000 });
    } else {
      window.setTimeout(loadOtherFonts, 0);
    }
  }

  if (document.readyState === "complete") {
    scheduleFontLoading();
  } else {
    window.addEventListener("load", scheduleFontLoading, { once: true });
  }
}

const registry = JSON.stringify(PREFERENCE_REGISTRY).replace(/</g, "\\u003c");
const fonts = JSON.stringify(fontBootRegistry).replace(/</g, "\\u003c");
const code = `(${initializePreferences.toString()})(${registry}, ${fonts});`;

export function ThemeBootScript() {
  // biome-ignore lint/security/noDangerouslySetInnerHtml: Inline local code and escaped registry data before hydration.
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
