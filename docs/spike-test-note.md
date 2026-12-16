---
title: "+1 All-Purpose Tool"
id: "0d7"
bonus_weapon: "+1"
tags: [spike-test]
---

# TTRPG Dice spike test note

Copy this whole note into a scratch vault (never your real vault). It holds the real text shapes from the spike corpus, each with the corpus case ids and the result a click should give. `docs/spike-testing.md` says which section each manual test uses. Revision 2 of this note: the sections were renumbered and reordered; the table in `docs/spike-testing.md` maps old section numbers to the new ones.

Sections 1 to 12 are plain text shapes, tested in Reading mode. Sections 13 and 14 mix Reading mode and Live Preview. Sections 15 to 17 are tables and stat blocks. Section 18 is the twenty-span list. Each heading ends with the mode to test in.

How to read a section:

- The paragraph, quote, list item or table above an `Expect` line is the fixture. Click the text named in the `Expect` line.
- `rolls` means a click rolls at once. The notice shows the total (a check shows `N - failed` or `N - succeeded`). The range in brackets is the lowest and highest total the formula can give.
- `fills` means a partial fill: a click rolls nothing, shows the notice `Formula waiting in the tray`, and puts the shown formula in the tray input once the tray is open. You type the missing value and press Enter.
- `Expect: nothing` means no text in the fixture is clickable.
- Everything else in a fixture, such as the other numbers in a line, must not be clickable. If something extra is clickable, record it.
- An `Expect` line marked UNVERIFIED depends on how Obsidian draws the content. The recogniser result for the raw text is stated, and only a test in Obsidian can confirm it.
- Formulas inside an `Expect` or `Note` line are in code spans on purpose, so they do not roll.
- Wikilinks point at notes that do not exist in a scratch vault. They still render as links. Clicking a link opens or offers to create a note; that is expected.

## Section 1. Attack lines (c001, c002, c003, c004, c006, c007, c008). Test in: Reading mode

> ***Club*** Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 4 (1d4 + 2) bludgeoning damage.

- Expect: `+4` rolls `1d20+4` (5 to 24); `1d4 + 2` rolls `1d4 + 2` (3 to 6)

> ***Bite*** Melee Attack: +3, reach 5 ft. Hit: 10 (2d6 + 3) Piercing damage plus 7 (2d6) Poison damage.

- Expect: `+3` rolls `1d20+3` (4 to 23); `2d6 + 3` rolls `2d6 + 3` (5 to 15); `2d6` rolls `2d6` (2 to 12)

*Melee Weapon Attack*: +9 to hit, reach 5 ft., one creature. *Hit*: 8 (1d6 + 5) piercing damage.

- Expect: `+9` rolls `1d20+9` (10 to 29); `1d6 + 5` rolls `1d6 + 5` (6 to 11)

> ***Claw*** *Melee Weapon Attack:* +10 to hit, reach 5 ft., one target. *Hit:* 22 (2d6 + 5) slashing damage.

- Expect: `+10` rolls `1d20+10` (11 to 30); `2d6 + 5` rolls `2d6 + 5` (7 to 17)

> ***Claw (Slaad Only)*** Melee Attack: Bonus equals your spell attack modifier, reach 5 ft. Hit: 1d10 + 3 + the spell's level Slashing damage, and the target can't regain [[variant-rule/Hit Points|Hit Points]] until the start of the spirit's next turn.

- Expect: `1d10 + 3` rolls `1d10 + 3` (4 to 13)

Each ballista has a +6 bonus to hit and deals 16 (3d10) piercing damage on a hit.

- Expect: `+6` rolls `1d20+6` (7 to 26); `3d10` rolls `3d10` (3 to 30)

- Tentacles: +8 to hit, `dice:1d4+2` poison + DC 13 Con save or paralyzed 1 minute (repeat save end of each turn)

- Expect: `+8` rolls `1d20+8` (9 to 28); `DC 13` rolls `1d20>=13` (1 to 20)

## Section 2. Saves, skills and initiative with wikilinks (c010, c020, c021). Test in: Reading mode

> : [[ability/Dexterity|Dexterity]] +5, [[ability/Wisdom|Wisdom]] +6

- Expect: `+5` rolls `1d20+5` (6 to 25); `+6` rolls `1d20+6` (7 to 26)

> : [[skill/History|History]] +7, [[skill/Perception|Perception]] +11, [[skill/Persuasion|Persuasion]] +8, [[skill/Stealth|Stealth]] +5

- Expect: `+7` rolls `1d20+7` (8 to 27); `+11` rolls `1d20+11` (12 to 31); `+8` rolls `1d20+8` (9 to 28); `+5` rolls `1d20+5` (6 to 25)

> **Initiative**
> : 20 (+10)

- Expect: `+10` rolls `1d20+10` (11 to 30)

## Section 3. Ability score shape (c013, c014, c015). Test in: Reading mode

| STR | DEX | CON | INT | WIS | CHA |
|---|---|---|---|---|---|
| 15 (+2) | 14 (+2) | 14 (+2) | 8 (-1) | 10 (+0) | 10 (+0) |

- Expect: `+2` rolls `1d20+2` (3 to 22); `+2` rolls `1d20+2` (3 to 22); `+2` rolls `1d20+2` (3 to 22); `-1` rolls `1d20-1` (0 to 19); `+0` rolls `1d20+0` (1 to 20); `+0` rolls `1d20+0` (1 to 20)

> ***Gauntlets of Ogre Power*** Horgar wields [[item/Gauntlets of Ogre Power|Gauntlets of Ogre Power]] giving him a Strength score of 19 (+4).

- Expect: `+4` rolls `1d20+4` (5 to 24)

> A dust devil has the statistics of an air elemental, but it can't fly, has a speed of 50 feet, and has an Intelligence and Charisma of 1 (-5).

- Expect: `-5` rolls `1d20-5` (-4 to 15)

## Section 4. Hit point formulas and division (c011, c012). Test in: Reading mode

> **Hit Points**
> : 135 (15d12 + 75)

- Expect: `15d12 + 75` rolls `15d12 + 75` (90 to 255)

> **Hit Points**
> : 26 ((8d8 + 16) ÷ 2)

- Expect: `(8d8 + 16) ÷ 2` rolls `(8d8 + 16) ÷ 2` (12 to 40)

## Section 5. Recharge (c035, c036, c037, c038, c040, c041, c042). Test in: Reading mode

> ***Fire Breath (Recharge 5–6)*** [[ability/Dexterity|Dexterity]] Saving Throw: DC 18, each creature in a 60-foot-long, 5-foot-wide [[variant-rule/Line Area of Effect|Line]]. Failure: 45 (10d8) Fire damage. Success: Half damage.

- Expect: `Recharge 5–6` rolls `1d6>=5` (1 to 6); `DC 18` rolls `1d20>=18` (1 to 20); `10d8` rolls `10d8` (10 to 80)

> ***Plague Winds (Fiend Form Only; Recharge 5-6)*** The tlacatecolo emits a chilling wind in a 60-foot line. Each creature in that area must succeed on a DC 13 Constitution saving throw or take 26 (4d12) cold damage.

- Expect: `Recharge 5-6` rolls `1d6>=5` (1 to 6); `DC 13` rolls `1d20>=13` (1 to 20); `4d12` rolls `4d12` (4 to 48)

> ***Petrifying Gaze (Recharge 4–6)*** [[ability/Constitution|Constitution]] Saving Throw: DC 12, each creature in a 30-foot [[variant-rule/Cone Area of Effect|Cone]].

- Expect: `Recharge 4–6` rolls `1d6>=4` (1 to 6); `DC 12` rolls `1d20>=12` (1 to 20)

> ***Possession (Recharge 6)*** [[ability/Charisma|Charisma]] Saving Throw: DC 13, one Humanoid Agony can see within 5 feet.

- Expect: `Recharge 6` rolls `1d6>=6` (1 to 6); `DC 13` rolls `1d20>=13` (1 to 20)

- **Recharge X–Y.** This notation means a monster can use

- Expect: nothing

- **Recharge after a Short or Long Rest.** This notation means the monster can use the stat block part

- Expect: nothing

For example, "Recharge 5–6" in an action means a monster can take the action once. Then, at the start of each of the monster's turns, it rolls.

- Expect: `Recharge 5–6` rolls `1d6>=5` (1 to 6)

## Section 6. DC, and DC with a plus (c043, c044, c045, c046, c047, c048, c049, c050, c051). Test in: Reading mode

> ***Grab*** Melee Attack: +4, reach 10 ft. Hit: 9 (2d6 + 2) Bludgeoning damage. If the target is a Medium or smaller creature, it has the [[condition/Grappled|Grappled]] condition (escape DC 12).

- Expect: `+4` rolls `1d20+4` (5 to 24); `2d6 + 2` rolls `2d6 + 2` (4 to 14); `DC 12` rolls `1d20>=12` (1 to 20)

**DC 10**: Planar vortices are incredibly destructive. No one can expect to enter a vortex and survive.

- Expect: `DC 10` rolls `1d20>=10` (1 to 20)

A character who searches the west wall for secret doors and succeeds on a DC 15 Wisdom (Perception) check notices the secret door.

- Expect: `DC 15` rolls `1d20>=15` (1 to 20)

The target must succeed on a Dexterity saving throw (DC 8 plus your Dexterity modifier and [[variant-rule/Proficiency|Proficiency Bonus]]) or take 2d6 Acid damage.

- Expect: `DC 8` fills `1d20>=8+`; `2d6` rolls `2d6` (2 to 12)

A creature that hears the mimicry must succeed on a Wisdom ([[skill/Insight|Insight]]) check to determine the effect is faked (DC 8 plus your Charisma modifier and [[variant-rule/Proficiency|Proficiency Bonus]]).

- Expect: `DC 8` fills `1d20>=8+`

A creature must succeed on a Constitution saving throw (DC 8 + the lycanthrope's proficiency bonus + the lycanthrope's Constitution modifier) or be cursed.

- Expect: `DC 8` fills `1d20>=8+`

> ***Undead Fortitude*** If damage reduces the zombie to 0 [[variant-rule/Hit Points|Hit Points]], it makes a Constitution saving throw (DC 5 plus the damage taken) unless the damage is Radiant.

- Expect: `DC 5` fills `1d20>=5+`

If a Cunning Strike effect requires a saving throw, the DC equals 8 plus your Dexterity modifier and [[variant-rule/Proficiency|Proficiency Bonus]].

- Expect: nothing

If the effect requires a saving throw, the DC equals 8 + your proficiency bonus + your Constitution modifier.

- Expect: nothing

## Section 7. Percent chance, likely and cumulative (c052, c053, c054, c055, c057, c059, c060, c061, c062, c063, c064, c066). Test in: Reading mode

> ***Wishes*** The dao has a 30 percent chance of knowing the [[spell/Wish|Wish]] spell.

- Expect: `30 percent chance` rolls `1d100<=30` (1 to 100)

There is a 5 percent chance that the message doesn't arrive. You know if the delivery fails.

- Expect: `5 percent chance` rolls `1d100<=5` (1 to 100)

An attempt to break into the shop is 75 percent likely to be noticed by someone who alerts the City Watch.

- Expect: `75 percent likely` rolls `1d100<=75` (1 to 100)

Each time a creature falls into a cavity, the noise is 10 percent likely to draw 1d4 [[creature/Giant Rat|giant rats]] from the rubble field.

- Expect: `10 percent likely` rolls `1d100<=10` (1 to 100); `1d4` rolls `1d4` (1 to 4)

Each subsequent time the fan is used before the next dawn, it has a cumulative 20 percent chance of not working.

- Expect: `20 percent chance` fills `1d100<=20*`

There is a 10 percent cumulative chance that you instantly complete this transformation.

- Expect: `10 percent cumulative chance` fills `1d100<=10*`

Each time you subsequently drink a Potion of Longevity, there is 10 percent cumulative chance that you instead age by 1d6 + 6 years.

- Expect: `10 percent cumulative chance` fills `1d100<=10*`; `1d6 + 6` rolls `1d6 + 6` (7 to 12)

Each time they visit another town, there's a cumulative 25 percent chance of chwingas being present.

- Expect: `25 percent chance` fills `1d100<=25*`

There is a cumulative 25 percent chance for each casting after the first that you get no answer.

- Expect: `25 percent chance` fills `1d100<=25*`

On their initiative count each round, there's a noncumulative 20 percent chance that another [[creature/Warrior Veteran|Warrior Veteran]] arrives.

- Expect: `20 percent chance` rolls `1d100<=20` (1 to 100)

Whenever you buy a nonmagical item, you receive a 20 percent discount on it.

- Expect: nothing

Any nonmagical weapon takes a cumulative -1 penalty to attack rolls immediately after dealing damage to the pudding.

- Expect: `-1 penalty` fills `1d20-1+` (`cumulative` alone does nothing)

## Section 8. Plus N bonus (c007, c029, c067, c068, c069, c070, c073, c074). Test in: Reading mode

The sphere rolls initiative with a +8 bonus.

- Expect: `+8 bonus` fills `1d20+8+`

You have a +1 bonus to attack and damage rolls made with it. On a hit, the sword deals 1d10 force damage.

- Expect: `+1 bonus` fills `1d20+1+`; `1d10` rolls `1d10` (1 to 10)

You have a +1 bonus to AC while wearing this armor.

- Expect: `+1 bonus` fills `1d20+1+`

After one workweek, the character makes an Intelligence check with a +1 bonus per 50 gp spent beyond the initial 50 gp, to a maximum of +6.

- Expect: `+1 bonus` fills `1d20+1+`

- Arcane spellcasters gain a +6 bonus.

- Expect: `+6 bonus` fills `1d20+6+`

To reflect the availability of items in your campaign, you can apply a -10 penalty for low magic campaigns or a +10 bonus for high magic campaigns.

- Expect: `-10 penalty` fills `1d20-10+`; `+10 bonus` fills `1d20+10+`
- Note (c029, resolved in revision 14): both `bonus` and `penalty` fill the tray (REC-12). The penalty tray text `1d20-10+` is an implementation default [I] awaiting your confirmation.

## Section 9. Multiplication, division, units and thousands separators (c075 to c094). Test in: Reading mode

| Rarity | Cost |
|---|---|
| Common | (1d6 + 1) × 10 gp |
| Very rare | (1d4 + 1) × 10 000 gp |

- Expect: `(1d6 + 1) × 10` rolls `(1d6 + 1) × 10` (20 to 70); `(1d4 + 1) × 10 000` rolls `(1d4 + 1) × 10 000` (20000 to 50000)

| d100 | Effects (lasts 1d10 × 10 hours) |
|---|---|
| 1 | A strange effect |

- Expect: `d100` rolls `d100` (1 to 100); `1d10 × 10` rolls `1d10 × 10` (10 to 100)

> Each creature must succeed at a DC 24 Constitution saving throw or be flung 3d6 × 10 feet through the air. A creature smashed into a solid object takes 1d6 bludgeoning damage for every 10 feet moved or fallen.

- Expect: `DC 24` rolls `1d20>=24` (1 to 20); `3d6 × 10` rolls `3d6 × 10` (30 to 180); `1d6` rolls `1d6` (1 to 6)

90 lb. + 2d12 × (1d4) lb.

- Expect: `2d12 × (1d4)` rolls `2d12 × (1d4)` (2 to 96)

10 gp + 2d6

- Expect: `2d6` rolls `2d6` (2 to 12)

A 5 ft. × 7 ft. carpet can carry up to 600 lb. at a fly speed of 40 feet.

- Expect: nothing

When you shift, you gain temporary hit points equal to 2 × your proficiency bonus.

- Expect: nothing

| Roll | Name |
|---|---|
| K ♣ | [[creature/Bandit\|Bandit]] ×4 |

- Expect: nothing

| Wager | Wager ÷ 7 |
|---|---|
| 7:1 | 2–8 |

- Expect: nothing

Speed ÷ 10

- Expect: nothing

| Wager | Name |
|---|---|
| 7:1 | d8 |

- Expect: `d8` rolls `d8` (1 to 8)
- Note (c085, resolved in revision 14): `d8` rolls in a table cell (TBL-01). A cell such as `Wager ÷ 7` (no dice term) and a range such as `2–8` do not roll.

| Roll | Result |
|---|---|
| 1 | 1d6 x 10 GP and 2d4 guards |

- Expect: `1d6` rolls `1d6` (1 to 6); `2d4` rolls `2d4` (2 to 8)
- Note: the letter `x` is not a multiplication sign (REC-08 names `×`). `1d6 x 10` is not one formula, so each die rolls alone.

28 000 (8d6 × 1 000) gp

- Expect: `8d6 × 1 000` rolls `8d6 × 1 000` (8000 to 48000)

210 000 (6d6 × 10 000) gp

- Expect: `6d6 × 10 000` rolls `6d6 × 10 000` (60000 to 360000)

| Roll | Treasure | Count |
|---|---|---|
| 11–16 | 8d8 × 1 000 (36 000) GP | 1d4 |

- Expect: `8d8 × 1 000` rolls `8d8 × 1 000` (8000 to 64000); `1d4` rolls `1d4` (1 to 4)

Plunder its hoard: 4d6 × 1 000 gp, 5d6 × 100 pp, 3d6 500 gp gems, and 1d6 magic items.

- Expect: `4d6 × 1 000` rolls `4d6 × 1 000` (4000 to 24000); `5d6 × 100` rolls `5d6 × 100` (500 to 3000); `3d6` rolls `3d6` (3 to 18); `1d6` rolls `1d6` (1 to 6)

Each giant has a sack containing 2d6 × 100 gp, 1d6 100 gp gems, and one mundane item.

- Expect: `2d6 × 100` rolls `2d6 × 100` (200 to 1200); `1d6` rolls `1d6` (1 to 6)

A hidden compartment in one wall holds a fat leather pouch containing 10 500 gp gemstones. A successful DC 17 Wisdom ([[skill/Perception|Perception]]) check reveals it.

- Expect: `DC 17` rolls `1d20>=17` (1 to 20)
- Note (c093, resolved in revision 14): `DC 17` rolls (REC-09, a DC rolls in every context). `10 500` does not roll (plain-space number, REC-08).

- 4 100-foot-long coils of silk rope

- Expect: nothing

> : [[creature/challenge-rating/Cr 13|CR 13]] (10,000 XP)

- Expect: nothing

## Section 10. Sign look-alikes (c017, c018, c019, c096, c097, c098, c099, c100). Test in: Reading mode

| Infant | Tiny |
|---|---|
| Up to 1 month | AC 10; 4 (1d4 + 2) hit points; speed 10 ft., climb 10 ft.; Str 9 (−1); Challenge 0 (0 XP) |

- Expect: `1d4 + 2` rolls `1d4 + 2` (3 to 6); `−1` rolls `1d20-1` (0 to 19)

- They have an Intelligence of 2 (–4), a Wisdom of 6 (–2), and a Charisma of 1 (–5).

- Expect: `–4` rolls `1d20-4` (-3 to 16); `–2` rolls `1d20-2` (-1 to 18); `–5` rolls `1d20-5` (-4 to 15)

The bird has a Dexterity of 16 (+3), and a score of 1 (−5) in all other abilities.

- Expect: `+3` rolls `1d20+3` (4 to 23); `−5` rolls `1d20-5` (-4 to 15)

The drow slay the demon, with the drow elite warrior and 1d4−1 drow surviving the encounter.

- Expect: `1d4−1` rolls `1d4−1` (0 to 3)

There are 1d6–1 [[creature/Bullywug Warrior|Bullywug Warrior]] and 1d6–1 [[creature/group/Lizardfolk|lizardfolk]] present in the outer ward.

- Expect: `1d6–1` rolls `1d6–1` (0 to 5); `1d6–1` rolls `1d6–1` (0 to 5)

It makes melee weapon attacks with a +5 bonus, dealing 1 (1d4−1) bludgeoning damage on a hit.

- Expect: `+5 bonus` fills `1d20+5+`; `1d4−1` rolls `1d4−1` (0 to 3)

> - **Days of Thunder (–35000 DR to–30000 DR).** Water recedes to reveal the supercontinent.

- Expect: nothing

| Speed | Penalty |
|---|---|
| Fast | −5 penalty to passive Wisdom ([[skill/Perception\|Perception]]) scores; no foraging |

- Expect: `−5 penalty` fills `1d20-5+`

## Section 11. Two formulas and boundaries (c101). Test in: Reading mode

> The damage increases by one die when you reach levels 5 (2d8 or 2d12), 11 (3d8 or 3d12), and 17 (4d8 or 4d12).

- Expect: `2d8` rolls `2d8` (2 to 16); `2d12` rolls `2d12` (2 to 24); `3d8` rolls `3d8` (3 to 24); `3d12` rolls `3d12` (3 to 36); `4d8` rolls `4d8` (4 to 32); `4d12` rolls `4d12` (4 to 48)

## Section 12. No-roll cases (c024, c025, c026, c030, c031, c032, c033). Test in: Reading mode

> : +5

- Expect: nothing

- **Proficiency Bonus** +2

- Expect: nothing

One nonmagical weapon in your possession becomes a [[item/1 Weapon|+1 Weapon]] while you wield it.

- Expect: nothing

> : 100 (-5 ft. speed per 25 damage taken)

- Expect: nothing

> ***Reduced Threat*** A reduced-threat monster takes a −2 penalty on attack rolls and saving throws.

- Expect: `−2 penalty` fills `1d20-2+`

| Item | Price |
|---|---|
| Picture or other likeness | -2 |

- Expect: nothing

> - **ASI (Level 4)** +2 Wisdom (16 -> 18)

- Expect: nothing

## Section 13. Heading, callout title and the Live Preview body line (no corpus case; used by tests T21 to T25, T29, T46, T48, T49, T58, T59, T64 and T74). Test in: Reading mode, then Live Preview, then Source mode

#### Heading 1d20

- Expect (UNVERIFIED): `1d20` rolls `1d20` (1 to 20)
- Note (T22, T64): a click on the heading formula must roll and must not fold the heading.

> [!reference] Callout title 1d20
> Callout text 2d8 + 2.

- Expect (UNVERIFIED): `1d20` rolls `1d20` (1 to 20); `2d8 + 2` rolls `2d8 + 2` (4 to 18)
- Note (T22): a click on the callout title formula must roll and must not fold the callout.

Hit for 2d6 + 3 damage, DC 15 Dexterity, +7 to hit, 135 (15d12 + 75).

- Expect: `2d6 + 3` rolls `2d6 + 3` (5 to 15); `DC 15` rolls `1d20>=15` (1 to 20); `+7` rolls `1d20+7` (8 to 27); `15d12 + 75` rolls `15d12 + 75` (90 to 255)

## Section 14. Code spans, links, URLs, fenced code, block id and the properties (c034, c008, c026). Test in: Reading mode, then Live Preview

- +6 to hit, range 120/480 ft, `dice:3d10` piercing

- Expect: `+6` rolls `1d20+6` (7 to 26)

An inline code span: `1d6`, a wikilink: [[Some Note|link 1d8]], a Markdown link: [link 1d8](https://example.com), and a URL: https://example.com/1d10

- Expect: nothing

```
code 1d4 and DC 15
```

- Expect (UNVERIFIED): nothing
- Note (T29): the recogniser works one line at a time and does not know fences, so this result depends on Obsidian. Reading mode draws a `pre` element, which the post-processor treats as code. Live Preview relies on the syntax tree, whose token names are not verified.

Block id line ^6d7

- Expect: nothing
- Note: the properties at the top of this note hold `id: "0d7"` and `bonus_weapon: "+1"`. Expect: nothing is clickable there (T27, T29).

## Section 15. Tables: die headers, body cells, several formulas in a cell (c079, c102 to c118). Test in: Reading mode, then Live Preview with the caret outside the table

| d6 | Circumstance |
|---|---|
| 1 | Rain |
| 2 | Fog |

- Expect: `d6` rolls `d6` (1 to 6)

| Wyrmling d100 | Young d100 | Adult d100 | Ancient d100 | Gem Value |
|---|---|---|---|---|
| Low | Low | Mid | High | Gem |

- Expect: `d100` rolls `d100` (1 to 100); `d100` rolls `d100` (1 to 100); `d100` rolls `d100` (1 to 100); `d100` rolls `d100` (1 to 100)

| d100 + Days | Result |
|---|---|
| 1 | Rain |

- Expect: `d100` rolls `d100` (1 to 100)

| d100 + | Result |
|---|---|
| 1 | Rain |

- Expect: `d100` rolls `d100` (1 to 100)

| Haunted Facilities | Magic Items Acquired | Cursed Item Chance (1d100) |
|---|---|---|
| None | None | Low |

- Expect: `1d100` rolls `1d100` (1 to 100)

| d20 | Effect |
|---|---|
| 1 | A strange hum |

- Expect: `d20` rolls `d20` (1 to 20)

| Roll | Treasure |
|---|---|
| 01–50 | 1d6 × 10 GP |

- Expect: `1d6 × 10` rolls `1d6 × 10` (10 to 60)

| Weapon | Hit | Damage | Range | Properties |
|---|---|---|---|---|
| Handaxe | +5 | 1d6+2 | 5 ft | Light, Thrown, Vex |

- Expect: `1d6+2` rolls `1d6+2` (3 to 8)

| d6 | Result |
|---|---|
| 1 | 1d6 visiting dignitaries ([[creature/Noble\|nobles]]) and 2d4 [[creature/Guard\|guards]] |
| 2 | Strong winds that kick up dust and reduce visibility to 1d6 feet for 1d4 hours |
| 3 | d6;d8 |

- Expect: `d6` rolls `d6` (1 to 6); `1d6` rolls `1d6` (1 to 6); `2d4` rolls `2d4` (2 to 8); `1d6` rolls `1d6` (1 to 6); `1d4` rolls `1d4` (1 to 4); `d6` rolls `d6` (1 to 6); `d8` rolls `d8` (1 to 8)

| Race | Height | Weight | Weight modifier | Weight multiplier |
|---|---|---|---|---|
| Eladrin | 4'6" | 90 lb. | +2d12 | ×(1d4) lb. |

- Expect: `2d12` rolls `2d12` (2 to 24); `1d4` rolls `1d4` (1 to 4)

| Roll | Effect | Roll | Effect | Roll | Effect | Roll | Effect |
|---|---|---|---|---|---|---|---|
| 1–4 | +4 | 10–12 | 5 (1d10) | +8 | 13–15 | 11 (2d10) | End |

- Expect: `1d10` rolls `1d10` (1 to 10); `2d10` rolls `2d10` (2 to 20)

| Roll | Result |
|---|---|
| 97–00 | [[item/Well of Many Worlds\|Well of Many Worlds]] |
| 97-00 | 1 [[creature/Ancient Black Dragon\|ancient black dragon]] |

- Expect: nothing

| Encounter | Low | High | Note |
|---|---|---|---|
| [[book/Tomb of Annihilation/Appendix B - Random Encounters#^5d1\|Goblins]] | 36–40 | 36–40 | — |

- Expect: nothing

## Section 16. Pipe-table stat block, not in a callout (c022, c023). Test in: Reading mode, then Live Preview with the caret outside the table

| | STR | DEX | CON | INT | WIS | CHA |
|---|---|---|---|---|---|---|
| Score | 15 | 14 | 14 | 8 | 10 | 10 |
| Mod | +4 | +1 | +4 | +3 | +2 | +3 |
| Save | +2 | +0 | +1 | +1 | +2 | +4 |

- Expect: `+4` rolls `1d20+4` (5 to 24); `+1` rolls `1d20+1` (2 to 21); `+4` rolls `1d20+4` (5 to 24); `+3` rolls `1d20+3` (4 to 23); `+2` rolls `1d20+2` (3 to 22); `+3` rolls `1d20+3` (4 to 23); `+2` rolls `1d20+2` (3 to 22); `+0` rolls `1d20+0` (1 to 20); `+1` rolls `1d20+1` (2 to 21); `+1` rolls `1d20+1` (2 to 21); `+2` rolls `1d20+2` (3 to 22); `+4` rolls `1d20+4` (5 to 24)
- Note (UNVERIFIED, T37, T38): in Live Preview a plain table is probably a table widget, which the editor extension cannot reach. The Reading-mode post-processor then handles each cell, and whether the row label is available at that moment is what T38 tests. The list above is the recogniser result for the raw rows.

## Section 17. Callout stat block (c022, c023). Test in: Reading mode, then Live Preview with the caret outside the callout, then Live Preview with the caret inside it

> [!info] Goblin boss
> *Small humanoid, neutral evil*
>
> **Hit Points** 21 (6d6)
> **Initiative**
> : 12 (+2)
>
> | | STR | DEX | CON | INT | WIS | CHA |
> |---|---|---|---|---|---|---|
> | Score | 15 | 14 | 14 | 8 | 10 | 10 |
> | Mod | +4 | +1 | +4 | +3 | +2 | +3 |
> | Save | +2 | +0 | +1 | +1 | +2 | +4 |

- Expect: `6d6` rolls `6d6` (6 to 36); `+2` rolls `1d20+2` (3 to 22); `+4` rolls `1d20+4` (5 to 24); `+1` rolls `1d20+1` (2 to 21); `+4` rolls `1d20+4` (5 to 24); `+3` rolls `1d20+3` (4 to 23); `+2` rolls `1d20+2` (3 to 22); `+3` rolls `1d20+3` (4 to 23); `+2` rolls `1d20+2` (3 to 22); `+0` rolls `1d20+0` (1 to 20); `+1` rolls `1d20+1` (2 to 21); `+1` rolls `1d20+1` (2 to 21); `+2` rolls `1d20+2` (3 to 22); `+4` rolls `1d20+4` (5 to 24)
- Note (T37, observed 2026-12-14): in Live Preview with the caret outside, Obsidian draws this callout as a rendered widget with a real table; with the caret inside, it shows editable lines with pipe text and the formulas are marked, except the `Score` row.
- Note (UNVERIFIED, T36, T38): the `Mod` and `Save` cells roll because the first cell of the row names the row. The `Score` row has bare numbers, which never roll. The first `+2` after `Initiative` comes from the `12 (+2)` shape.

## Section 18. Twenty spans for tab order, touch and quick clicks (no corpus case; used by tests T39, T43 to T45, T48, T49, T51, T60 and T68 to T72). Test in: Reading mode

- Alpha 1d4
- Bravo 1d6
- Charlie 1d8
- Delta 1d10
- Echo 1d12
- Foxtrot 1d20
- Golf 2d4
- Hotel 2d6
- India 2d8
- Juliet 2d10
- Kilo 2d12
- Lima 3d4
- Mike 3d6
- November 3d8
- Oscar 3d10
- Papa 3d12
- Quebec 4d4
- Romeo 4d6
- Sierra 4d8
- Tango 4d10

- Expect: `1d4` rolls `1d4` (1 to 4); `1d6` rolls `1d6` (1 to 6); `1d8` rolls `1d8` (1 to 8); `1d10` rolls `1d10` (1 to 10); `1d12` rolls `1d12` (1 to 12); `1d20` rolls `1d20` (1 to 20); `2d4` rolls `2d4` (2 to 8); `2d6` rolls `2d6` (2 to 12); `2d8` rolls `2d8` (2 to 16); `2d10` rolls `2d10` (2 to 20); `2d12` rolls `2d12` (2 to 24); `3d4` rolls `3d4` (3 to 12); `3d6` rolls `3d6` (3 to 18); `3d8` rolls `3d8` (3 to 24); `3d10` rolls `3d10` (3 to 30); `3d12` rolls `3d12` (3 to 36); `4d4` rolls `4d4` (4 to 16); `4d6` rolls `4d6` (4 to 24); `4d8` rolls `4d8` (4 to 32); `4d10` rolls `4d10` (4 to 40)
