import { setPreferenceCookie } from "@/server/server-actions";

import { setClientCookie } from "../cookie";
import { setLocalStorageValue } from "../local-storage";
import { PREFERENCE_REGISTRY, type PreferenceKey, type PreferenceValueMap } from "./preferences-config";

export async function persistPreference<K extends PreferenceKey>(key: K, value: PreferenceValueMap[K]): Promise<void> {
  try {
    switch (PREFERENCE_REGISTRY[key].persistence) {
      case "none":
        return;

      case "client-cookie":
        setClientCookie(key, value);
        return;

      case "server-cookie":
        await setPreferenceCookie({ data: { key, value } });
        return;

      case "localStorage":
        setLocalStorageValue(key, value);
        return;
    }
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error(`[Preferences] Failed to save ${key}`, error);
    }
  }
}
