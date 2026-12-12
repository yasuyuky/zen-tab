import browser from "webextension-polyfill";
import { ZenTabSettings, defaultSettings } from "./settings";

export async function loadSettings(): Promise<ZenTabSettings> {
  const [syncResult, localResult] = await Promise.all([
    browser.storage.sync.get({
      accentColor: defaultSettings.accentColor,
      showFavicon: defaultSettings.showFavicon,
      themeMode: defaultSettings.themeMode,
      enableHistorySearch: defaultSettings.enableHistorySearch,
    }),
    browser.storage.local.get({
      enableDia: defaultSettings.enableDia,
      backgroundImage: defaultSettings.backgroundImage,
    }),
  ]);
  return {
    ...syncResult,
    backgroundImage: localResult.backgroundImage,
    enableDia: localResult.enableDia,
  } as ZenTabSettings;
}
