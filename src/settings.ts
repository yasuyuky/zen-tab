export type ThemeMode = "light" | "dark" | "system";

export interface ZenTabSettings {
  accentColor: string;
  backgroundImage: string;
  showFavicon: boolean;
  themeMode: ThemeMode;
  enableHistorySearch: boolean;
  enableDia: boolean;
}

export const defaultSettings: ZenTabSettings = {
  accentColor: "#0060df",
  backgroundImage: "",
  showFavicon: true,
  themeMode: "system",
  enableHistorySearch: false,
  enableDia: false,
};
