# Run the vault dry run

Use this guide to find what the recogniser marks as a formula and what it misses in a real vault. The dry run belongs to milestone M4. Run it again after a change to the recogniser or to the generator. For terms, see the [Glossary](../glossary.md).

The tool reads the notes of the vault. It never writes into the vault. It refuses an output folder inside the vault.

## Before you start

- Install the packages. In the repository root, run `npm install`.
- Find the path of the vault folder. For example, `c:/Users/arnoe/GitHub/fivetools-md/out`.
- Leave the vault open in Obsidian if you want. The tool only reads files.

## Steps

1. Open a terminal in the repository root.
2. Run `node scripts/vault-dry-run.mjs <vault-folder>`. Replace `<vault-folder>` with the path of the vault.
   Expected: the terminal shows the number of notes and spans, and the path of the output folder.
3. To choose the output folder, add `--out <folder>`. The default is `scan-output` in the repository root. Git ignores it.
4. To keep more samples for each rule, add `--samples 30`. The default is 12.
5. Open `scan-output/summary.md`.
   Expected: the file shows spans for each rule and kind, evaluation failures, dice-like text with no span, and timing.
6. Open `scan-output/summary.json` for the same data with shapes and samples. Each sample has a path, a line, a column and the text around it.
7. Open `scan-output/spans.jsonl` for every span. Each line is one span.
8. Open `scan-output/misses.jsonl` for every piece of dice-like text that has no span. Each line is one hit.
9. To list a rule, run `jq -c 'select(.rule=="dc")' scan-output/spans.jsonl`. Use the rule name that you want.

## Read the result

- **Spans for each rule**: compare each count with the dated scans in [the requirements](../specs/dice-roller/requirements.md). A difference is not a defect until you know why it exists.
- **Evaluation failures**: each distinct tray text goes through the real evaluator. A failure is a formula that the recogniser marks and the evaluator rejects. Fix these first.
- **Dice-like text with no span**: the tool finds these with its own patterns. The column **In blocked text** says `yes` when the text sits in inline code, link text, a link target, a URL, a block ID or a comment. The requirements exclude those on purpose.
- **Timing**: the numbers cover the recogniser in Node. They do not cover the drawing of marks in Obsidian.

## What the tool skips

- Files and folders whose name starts with a dot, such as `.obsidian`.
- Frontmatter and fenced code blocks.

The tool does not model multi-line math blocks, multi-line comments or indented code. It scans each line on its own, as Live Preview does.

## Check that the tool is read-only

1. Run `npx vitest run test/scripts` in the repository root.
   Expected: the test "leaves the scanned folder byte-for-byte unchanged" passes.
2. Obsidian can change files of an open vault, such as `workspace.json`. Do not read those changes as the work of the tool.
