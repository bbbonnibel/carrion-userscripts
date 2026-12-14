# [Bonnibel's carrion userscripts](https://bbbonnibel.github.io/carrion-userscripts)

These are small userscripts made for [carrion.chat](https://carrion.chat/) to improve quality of life.

Each userscript focuses on doing one specific thing, so you can install only the modifications you want. You will need to install a userscript manager extension like [Tampermonkey](https://www.tampermonkey.net/) in order to use them.

- **Contact:** These userscripts are maintained by ***Bonnibel*** and ***Spider-Gwen***. Message us if you have any issues!
- **Nerd stuff:** [View source on GitHub](https://github.com/bbbonnibel/carrion-userscripts)

## New features

_These scripts introduce new features to your carrion experience._

### [Autocomplete](https://bbbonnibel.github.io/carrion-userscripts/script/autocomplete/autocomplete.user.js) (Beta)

Your chat messages now have an optional autocomplete for emojis, commands, and mentions. This is not autocorrect, it won't actually modify your message unless you tell it to. Autocomplete with <kbd>**⭾ Tab**</kbd> (not Enter).

- Autocompletes emojis by typing their name like this: `:heart:`
- Autocompletes `@mentions` for normal users.
- Autocompletes `?mentions` for bots.
- Autocompletes `/commands`. Start typing your command and it'll list matching commands. This script will never autocomplete `/me`, it's assumed if you're using this script you don't need help with that & it'd be a nuisance.

Coming soon:

- Autocomplete for commands needs a bit more work, and new commands need to be added.
- Autocomplete for `#rooms`.

### [Character Pins](https://bbbonnibel.github.io/carrion-userscripts/script/character-pins/character-pins.user.js)

Pin characters to the top of your dashboard. No matter what sort order you choose, those characters will appear before any others.

- Click a character's pin button to pin them to start.
- Right-click that pin button to pin them to the end.

### [Chat Unread Indicator](https://bbbonnibel.github.io/carrion-userscripts/script/chat-unread-indicator/chat-unread-indicator.user.js)

Introduces an unread indicator to your chat's sidebar, which will tell you if there's new messages out of view and whether any of them are mentions.

## Quality of life

_These scripts focus on positive adjustments to existing features._

### [Dashboard Revised](https://bbbonnibel.github.io/carrion-userscripts/script/dashboard-revised/dashboard-revised.user.js)

This script revises the dashboard page user experience.

- **Compact view:** You have the option to switch to a compact view for character cards.
- **Autosort:** If you toggle this on, then as you switch between sorting by name, created, etc, the sort order will update automatically. It ensures the listings sorts by name A-Z, most recently created/updated first, notifications first.
- **Focus notifications:** If any of your characters have notifications, there will now be a Focus button that filters the character grid down to only those characters with notifications.

### [Compact Character Controls](https://bbbonnibel.github.io/carrion-userscripts/script/compact-character-controls/compact-character-controls.user.js)

This script introduces a compact menu to the dashboard and character pages. Most lesser-used options on those pages get moved into that menu.

On your own character pages, this script adds a new “chat as this character” button to the top of the compact menu.

Exact changes:

- *Dashboard:* Tucks away the “Create New Character” and “Import from F-List” buttons into a menu.
- *Character page (yours):* Tucks away “Overwrite from F-List” and “Import Gallery” into a menu, and adds “Chat as this character” to the top of the list.
- *Character page (others):* Tucks away the mute, block, and report buttons into a menu.

### [Kink Switches](https://bbbonnibel.github.io/carrion-userscripts/script/kink-switches/kink-switches.user.js)

In the character's kink editor, replace the kink dropdowns with a set of Fave/Yes/Maybe/No buttons. To clear your setting, click the kink that's active.

🆕 Updated 21 Nov 2026:

- Bugfix: Kink switches now work correctly when you clone a kink.
- Kink switches now apply to partner preferences too.
- This script will now also apply in the character _creator,_ not just the character editor.

### [Kink Contexts Revised](https://bbbonnibel.github.io/carrion-userscripts/script/kink-contexts-revised/kink-contexts-revised.user.js)

Each kink gets a little cog icon beside it that can force contexts to show, even in “never show” mode.

The cog icon will have an indicator telling you if there's hidden selected contexts.

🆕 Updated 21 Nov 2026:

- Bugfix: The kink context toggle now works correctly when you clone a kink.
- This script will now also apply in the character _creator,_ not just the character editor.

### [Shiny Character Page Border](https://bbbonnibel.github.io/carrion-userscripts/script/character-border/character-border.user.js)

Character pages will now have their top border show the character's color.

This is like what happens on the search and dashboard pages, except for those it's the left edge.

### [Go to Trusted Images](https://bbbonnibel.github.io/carrion-userscripts/script/go-to-trusted-images/go-to-trusted-images.user.js)

Carrion intercepts most outgoing links with a “You are now leaving carrion” page. This script makes that page auto-forward if two conditions are met: (1) the link is on carrion's list of trusted image domains, *and* (2) it looks like an image link. Any other kinds of links, or images on any other kind of domain, are not auto-forwarded.

This implements a feature request we consider reasonable in a way that's opt-in. While this technically bypasses a security measure, our reasoning is this: this script is vulnerable if a trusted image host can host malicious files that look like images. If that is true, we should either ban that image host or ban that user. Someone has _already_ clicked on that link, and they're not going to read the URL a second time before they hit “continue”.

## Hotfixes

Hotfixes are temporary fixes. Expect these to last hours/days/weeks at most until a specific issue gets addressed.

### [Hotfix: Profile Character Lists](https://bbbonnibel.github.io/carrion-userscripts/script/hotfix-profile-character-lists/hotfix-profile-character-lists.user.js)

A profile's character lists will show up at the end of the profile's attributes (after gender, pronouns, etc) instead of at the top of the page.

### [Hotfix: Chat Bookmarks](https://bbbonnibel.github.io/carrion-userscripts/script/hotfix-chat-bookmarks/hotfix-chat-bookmarks.user.js)

The red X next to your bookmarks no longer shows up unless you're hovering over that bookmark.
