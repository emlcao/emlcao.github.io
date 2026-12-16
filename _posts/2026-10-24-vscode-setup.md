---
layout: post
title: "My VSCode/Cursor Setup with Vim & Spacemacs"
date: 2026-10-24
categories: [tools]
banner_color: yellow # pink, mint, lilac, and yellow
banner_character: moon # blob, cloud, cat, sprout, frog, ghost, tea, spots and moon
banner_bg: night #lilac, gradient, dots, grid, clouds, night, waves, and none
---

I have been gradually moving away from running Spacemacs in iTerm to modern IDEs like VSCode and Cursor. However, I did not want to lose the muscle memory and efficiency of a purely keyboard-driven workflow. 

I came across a great [post by David Haupt](https://davi.sh/blog/2023/01/vscode-like-emacs/) on replicating an Emacs/Spacemacs setup in VSCode. Below is a streamlined version of that guide, along with a few personal tweaks that David didn't mention that have made my daily workflow significantly smoother.

---

## 1. Essential Extensions & UI Cleanup

* **Install [Vim Plugin](https://marketplace.visualstudio.com/items?itemName=vscodevim.vim):** Handles core Vim navigation and modal editing.
* **Install [VSpaceCode + WhichKey](https://vspacecode.github.io/):** Replicates the leader-key chords from Spacemacs, making keybindings predictable and intuitive.
* **Disable Tabs:** Keeps the interface clean and encourages buffer-based navigation.
* **Disable the Activity Bar:** Maximizes screen real estate for code.

My VSCode after the change: 
![My VSCode after the change](/../assets/img/vscode.png)

---

## 2. Keybindings & Workflow Tweaks

### Focus Toggling
To quickly switch between the integrated terminal and the main editor without touching the mouse:

* **Terminal Focus:** `Alt` / `Option` + `j`
* **Editor Focus:** `Ctrl` + `k`

### Quick Escape (`fd` to Normal Mode)
To exit Insert Mode instantly without reaching for `Esc`, map `fd` in your `settings.json`:

```json
"vim.insertModeKeyBindings": [
  {
    "before": ["f", "d"],
    "after": ["<Esc>"]
  }
]
```
## 3. Fixing Key Repeat on macOS
If holding down `j` or `k` doesn't scroll continuously down a file, macOS's global press-and-hold feature is intercepting key repetition.

**For VSCode:**

Run the following command in your terminal and restart VSCode:
```bash
defaults write com.microsoft.VSCode ApplePressAndHoldEnabled -bool false
```
**For Cursor:**

Because Cursor uses a custom bundle identifier, you need to target its specific domain. You can find its identifier and disable key hold by running:

```bash
# Find the bundle identifier for Cursor
osascript -e 'id of app "Cursor"'
# Returns: com.todesktop.230313mzl4w4u92

# Alternatively, inspect Info.plist directly
/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" /Applications/Cursor.app/Contents/Info.plist

# Disable PressAndHold for Cursor
defaults write com.todesktop.230313mzl4w4u92 ApplePressAndHoldEnabled -bool false
```
After applying these tweaks, I have an IDE environment that feels light, fast, and remarkably close to home.
