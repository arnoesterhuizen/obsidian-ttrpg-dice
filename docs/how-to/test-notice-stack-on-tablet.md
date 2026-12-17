# How to test the notice stack on a tablet

This guide is test T80 (backlog B12, requirements RES-01 and RES-07). It checks the notice stack on a tablet. Terms are in the [Glossary](../glossary.md).

Status: UNVERIFIED. The unit tests prove the stack model in a simulated page. Only a run on the tablet can confirm touch, layering and appearance. Record each result as pass or fail. If a step fails, write what you saw.

## Before you start

- You need the tablet with Obsidian 1.13.0 or later and a scratch vault. Do not test in your real vault.
- You need a note that holds three or more rollable formulas, for example `1d20`, `2d6+3` and `1d20>=15`. The spike test note has them.
- Build the plugin on the computer. Run `npm run build` in the repository.
- Copy `main.js`, `manifest.json` and `styles.css` to `<Vault>/.obsidian/plugins/ttrpg-dice/` in the scratch vault on the tablet.

## Steps

1. Open Obsidian on the tablet. Open **Settings → Community plugins**. Turn on **TTRPG Dice**.
   Expected: the plugin is on. No error shows.

2. Open **Settings → TTRPG Dice**.
   Expected: the tab lists **Notification duration** only. It does not list **Mobile notification behaviour**.

3. Set **Notification duration** to 5. Close the settings.
   Expected: the settings close. No error shows.

4. Open the note in Reading mode. Tap `1d20`, then `2d6+3`, then `1d20>=15`. Tap fast, in less than three seconds.
   Expected: three notices show at the same time. They are in one vertical column, one under another. The oldest is at the top. Each notice shows its full text. No notice hides another.

5. Look at the top left of the screen while the notices show.
   Expected: the column may cover the sidebar toggle button (decision Q42). This is not a failure.

6. Wait 10 seconds. Do not touch the screen.
   Expected: the notices leave one by one, oldest first. The column is gone after the last notice leaves.

7. Tap `1d20` three times. While the three notices show, tap the middle notice.
   Expected: the middle notice leaves at once. The other two stay. The column closes up with no gap.

8. Open the tray. Check the log.
   Expected: the log holds all rolls from steps 4 and 7.

9. Open **Settings → TTRPG Dice**. Set **Notification duration** to 0. Close the settings. Tap `1d20` three times.
   Expected: three notices show.

10. Wait 30 seconds. Do not touch the screen.
    Expected: all three notices stay.

11. Tap each notice once.
    Expected: each notice leaves when you tap it. After the third tap the column is gone.

12. Tap `1d20`. Swipe from the left edge of the screen to open the left sidebar. Then swipe from the right edge to open the right sidebar.
    Expected: each sidebar opens. The notice does not block the swipe. Note whether the notice shows over or under the drawer.

13. Tap `1d20` three times. Turn the tablet from landscape to portrait.
    Expected: the column keeps all three notices. The notices fit the screen width. The text does not run off the edge.

14. Set the theme to the other mode (light or dark). Tap `1d20`.
    Expected: the notice text is easy to read. The notice has a visible edge.

15. Turn the plugin off in **Settings → Community plugins**, with a notice on the screen.
    Expected: the notice and the column leave at once. Nothing stays on the screen.

16. Check the desktop. Open the scratch vault on the desktop. Click `1d20` three times.
    Expected: the three notices stack as Obsidian does by default (test T44). The plugin column does not show on the desktop.

## Optional phone check

Repeat steps 4, 6 and 7 on a phone. The phone is a small test (decision O4).

## Report

Record the result of each step. Report a failed step to the maintainer with the step number and what you saw. When all steps pass, the maintainer sets B12 to "built and verified" in `docs/backlog.md`.
