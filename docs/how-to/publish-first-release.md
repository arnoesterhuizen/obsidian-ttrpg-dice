# Publish the first release

Use this procedure to publish version 0.1.0 of the TTRPG Dice plugin on GitHub. The agent that prepared this procedure did not run any command in it. For terms, see the [Glossary](../glossary.md).

## Before you start

You need these items:

- The `gh` command line tool, signed in as `arnoesterhuizen`.
- A clean working tree on the branch `main`, with the release preparation commit merged.
- The results of HT-34 and HT-35 in [Run the manual tests](run-manual-tests.md). Both block the release.

Decision O6 says: `minAppVersion` is `1.16.0`. The user chose this value on 2026-12-17 and did not run the load test HT-33. HT-33 is retired.

The release tag is the version in `manifest.json`, with no leading `v`. The tag is `0.1.0`.

## Check the files

1. In the repository root, run `git status --short`.
   - Expected: the command prints nothing.
2. Run `git branch --show-current`.
   - Expected: the command prints `main`.
3. Run `jq -r .version manifest.json`.
   - Expected: `0.1.0`.
4. Run `jq -r .minAppVersion manifest.json`.
   - Expected: `1.16.0`.
5. Run `jq -r '.["0.1.0"]' versions.json`.
   - Expected: `1.16.0`.
6. Run `npm test`.
   - Expected: all tests pass.
7. Run `npm run lint`.
   - Expected: no errors.
8. Run `npm run build`.
   - Expected: the file `main.js` is in the repository root.
9. Run `git ls-files main.js`.
   - Expected: the command prints nothing. The file `main.js` is not tracked.
10. If a check fails, stop. Do not continue.

## Confirm before the first push

11. **GATE. The user must say yes.** Ask the user: "May I create the public repository `arnoesterhuizen/obsidian-ttrpg-dice` and push `main`?"
12. If the user does not say yes in words, stop. Do not run step 13 or any later step.
13. Write down the answer of the user and the date.

## Create the repository and push

14. Run `gh repo create arnoesterhuizen/obsidian-ttrpg-dice --public --source=. --remote=origin`.
    - Expected: `gh` creates the repository and adds the remote `origin`. This command does not push.
15. Run `git remote -v`.
    - Expected: `origin` points to `https://github.com/arnoesterhuizen/obsidian-ttrpg-dice.git`.
16. Run `git push -u origin main`.
    - Expected: the branch `main` shows on GitHub.

## Create the release

17. Run `gh release create 0.1.0 main.js manifest.json styles.css --target main --title "0.1.0" --notes "First release."`.
    - Expected: `gh` prints the URL of the release.
18. Run `gh release view 0.1.0 --json tagName,assets --jq '.tagName, (.assets[].name)'`.
    - Expected: the first line is `0.1.0`. The next lines are `main.js`, `manifest.json` and `styles.css`.
19. If the tag has a leading `v`, stop. Delete the release and the tag, and start again from step 17.

## After the release

20. Open the release page in a browser.
    - Expected: it shows the 3 files.
21. Write down the release URL in `docs/specs/dice-roller/plan.md`, section "State".
