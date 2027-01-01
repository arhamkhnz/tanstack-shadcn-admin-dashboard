import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie } from "@tanstack/react-start/server";

import {
  isPreferenceValue,
  PREFERENCE_KEYS,
  PREFERENCE_REGISTRY,
  type PreferenceKey,
  type PreferenceValueMap,
  parsePreference,
} from "@/lib/preferences/preferences-config";
import { MAIL_LAYOUT_COOKIE } from "@/routes/(main)/mail/-components/mail-layout-config";

type PreferenceInput = { key: PreferenceKey; value: PreferenceValueMap[PreferenceKey] };

export const setPreferenceCookie = createServerFn({ method: "POST" })
  .validator((data: PreferenceInput) => {
    // TypeScript types aren't enforced at runtime, so validate incoming preferences.
    if (!data || !PREFERENCE_KEYS.includes(data.key)) return null;
    if (PREFERENCE_REGISTRY[data.key].persistence !== "server-cookie" || !isPreferenceValue(data.key, data.value)) {
      return null;
    }

    return data;
  })
  .handler(({ data }) => {
    if (!data) return;
    setCookie(data.key, data.value, {
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      sameSite: "lax",
    });
  });

export const getDashboardLayout = createServerFn({ method: "GET" }).handler(() => {
  function readSidebarPreference<K extends "sidebar_variant" | "sidebar_collapsible">(key: K) {
    const { persistence } = PREFERENCE_REGISTRY[key];
    const usesCookie = persistence === "client-cookie" || persistence === "server-cookie";
    return parsePreference(key, usesCookie ? getCookie(key) : undefined);
  }

  return {
    defaultOpen: getCookie("sidebar_state") !== "false",
    variant: readSidebarPreference("sidebar_variant"),
    collapsible: readSidebarPreference("sidebar_collapsible"),
  };
});

export const getMailLayoutCookie = createServerFn({ method: "GET" }).handler(() => getCookie(MAIL_LAYOUT_COOKIE));
