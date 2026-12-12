import browser from "webextension-polyfill";
import { createDiaClient } from "./dia";

export const dia = createDiaClient(message =>
  browser.runtime.sendNativeMessage("com.yasuyuky.zen_tab", message)
);
