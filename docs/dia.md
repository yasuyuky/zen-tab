# Dia on macOS

Dia can show tabs in its sidebar that are missing from the Chromium tabs API.
The optional helper reads the front Dia window through AppleScript. It only
responds when the active tab is the registered Zen Tab page.

## Setup

1. Run `npm run build`. Load `dist/` as an unpacked extension in Dia or reload
   the existing extension in `chrome://extensions`.
2. Copy Zen Tab's extension ID. In the repository, run
   `node native/install.mjs YOUR_EXTENSION_ID` with Node.js 22 or newer.
   This copies the helper to `~/Library/Application Support/Zen Tab/`.
   Only the specified extension origin is allowed. Run the installer again
   after changing the ID, Node path, or helper code.
3. In Zen Tab options, select **Include unloaded Dia tabs** and save.
   Allow native messaging when prompted. This setting is local to the device.
4. Open Zen Tab in Dia. If macOS requests permission to automate Dia, allow
   it for the helper to work. Reopen Zen Tab after granting permission.

**Tabs** and **Pinned** share one snapshot per Zen Tab page. Search runs
locally. Selecting a result focuses the original Dia tab by ID. Closing a
group closes every matching unpinned tab, including unloaded ones.
AppleScript supplies no favicons. Audible, History, the toolbar grouping
command and automatic duplicate cleanup still use the browser APIs.

If the helper fails, Zen Tab shows a notice and falls back to the browser
API. Check the extension ID, Node path, and macOS Privacy & Security →
Automation. Reopen Zen Tab to retry.

## Removal

Disable the option and save. Remove the installed helper directory and
`com.yasuyuky.zen_tab.json` at the path printed by the installer.
The manifest goes under `~/Library/Application Support/Google/Chrome/NativeMessagingHosts/`
when the Chrome support folder exists, otherwise under
`~/Library/Application Support/Dia/User Data/NativeMessagingHosts/`.
