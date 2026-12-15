# Jadestern’s DSH Plugins

English · [한국어](README.ko.md)

An independent plugin index for DeepSeek Harness. Not an official DSH catalog.

## Add to Discover

Enable **Plugins → Experimental plugins → Custom plugin indexes**, then open **Discover** and add this URL as an index source:

```text
https://raw.githubusercontent.com/jadestern/dsh-plugins/main/index.json
```

Adding the index does not install any plugins.

## Plugins

- [Workspace Jump](https://github.com/jadestern/dsh-workspace-jump) — search recent DSH folders with optional zoxide integration.
- [Command Palette](https://github.com/jadestern/dsh-command-palette) — Ctrl+K quick-switch palette for sessions, pages, and actions.
- [Turn Bookmarks](https://github.com/jadestern/dsh-turn-bookmarks) — save and revisit individual turns in a conversation.
- [Rosé Pine Moon Theme](https://github.com/jadestern/dsh-theme-rose-pine-moon) — Rosé Pine Moon color palette for the DSH Web GUI.
- [Web restart](https://github.com/jadestern/dsh-web-restart) — restart the DSH web service from the conversation header, with a 5 second cancel window.

Review each plugin before installation. Git versions are pinned to full commits. The index URL tracks main so readers can discover newer versions.

## Maintaining the index

Use Node, Git and authenticated GitHub CLI from a DSH shell with `DSH_INSTALL_DIR` set. No project dependencies are required. Run from this directory:

```sh
node catalog.mjs ../dsh-workspace-jump HEAD
node catalog.mjs
git diff -- index.json
```

Arguments: local plugin checkout, published Git ref, optional category, then optional keywords. Omit the category and keywords to keep existing metadata. Declare new categories under `metadata.categories` first. Use public jadestern repositories with a root DSH bundle. The generator checks GitHub visibility and commit existence, reads committed files without running plugin code, and uses commit time as the release timestamp. Bump the package version for new commits; existing versions are retained. Review the result, update this list, commit and push. Running without arguments validates only.
