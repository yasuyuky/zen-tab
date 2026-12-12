use framework "Foundation"
use scripting additions

on run argv
    set {action, pageURL} to items 1 thru 2 of argv
    tell application "Dia"
        set w to front window
        set currentID to id of active tab of w
        if URL of active tab of w is not pageURL then error "Zen Tab is not active"

        if action is "list" then
            set ids to id of tabs of w
            set dataRows to {currentID, ids, title of tabs of w, URL of tabs of w, isPinned of tabs of w}
            -- Separate Apple events can straddle a reorder or a tab closing.
            if ids is not (id of tabs of w) then error "Tabs changed"
        else
            repeat with tabID in items 3 thru -1 of argv
                set targetID to contents of tabID
                if targetID is currentID then error "Cannot target Zen Tab"
                set targetTab to a reference to tab id targetID of w
                if action is "focus" then
                    focus targetTab
                else if action is "close" then
                    if not (isPinned of targetTab) then close targetTab
                end if
            end repeat
            return "true"
        end if
    end tell

    set jsonData to current application's NSJSONSerialization's dataWithJSONObject:dataRows options:0 |error|:(missing value)
    return (current application's NSString's alloc()'s initWithData:jsonData encoding:4) as text
end run
