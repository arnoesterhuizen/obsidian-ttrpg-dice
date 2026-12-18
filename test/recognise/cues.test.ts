// Cue rules and overlap resolution (REC-02, REC-04, REC-05, REC-09, REC-12,
// PE-07, PE-08, REC-07, REC-11).
import { describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import { recognise } from "../../src/recognise";
import type { RecogniseOptions } from "../../src/recognise";

interface Hit {
	text: string;
	kind: string;
	tray: string;
}

function read(text: string, options?: RecogniseOptions): Hit[] {
	return recognise(text, options).map((s) => ({ text: text.slice(s.start, s.end), kind: s.kind, tray: s.tray }));
}

function roll(text: string, tray: string): Hit {
	return { text, kind: "roll", tray };
}

function partial(text: string, tray: string): Hit {
	return { text, kind: "partial-fill", tray };
}

describe("REC-02 attack, ability, skill and initiative bonuses", () => {
	it("Attack: followed by a signed number, with any prefix or emphasis (PE-07)", () => {
		expect(read("> Melee Attack: +5")).toEqual([roll("+5", "1d20+5")]);
		expect(read("- **Melee Attack:** +5")).toEqual([roll("+5", "1d20+5")]);
		expect(read("*Melee Weapon Attack*: +9 to hit, reach 5 ft.")).toEqual([roll("+9", "1d20+9")]);
		expect(read("*Melee Weapon Attack:* +10 to hit")).toEqual([roll("+10", "1d20+10")]);
		expect(read("Melee Attack: +4, reach 10 ft.")).toEqual([roll("+4", "1d20+4")]);
	});

	it("matches the cue case-insensitively (Q17)", () => {
		expect(read("makes the following melee attack: +8 to hit")).toEqual([roll("+8", "1d20+8")]);
	});

	it("Attack: without a signed number never rolls", () => {
		expect(read("> Melee Attack: Bonus equals your spell attack modifier, reach 5 ft.")).toEqual([]);
		expect(read("Attack: automatic hit")).toEqual([]);
	});

	it("Multiattack and Opportunity Attack are not the cue", () => {
		expect(read("- Multiattack: +5")).toEqual([]);
		expect(read("Opportunity Attack +5")).toEqual([]);
	});

	it("+N to hit and +N bonus to hit roll at once", () => {
		expect(read("- +6 to hit, range 120/480 ft")).toEqual([roll("+6", "1d20+6")]);
		expect(read("Each ballista has a +6 bonus to hit and deals")).toEqual([roll("+6", "1d20+6")]);
		expect(read("(spell save DC 17, +10 to hit with spell attacks)")).toEqual([
			roll("DC 17", "1d20>=17"),
			roll("+10", "1d20+10"),
		]);
	});

	it("an ability or skill name followed by a signed number", () => {
		expect(read("Dexterity +5, Wisdom +6")).toEqual([roll("+5", "1d20+5"), roll("+6", "1d20+6")]);
		expect(read("Perception +11, Sleight of Hand +4, Animal Handling +2")).toEqual([
			roll("+11", "1d20+11"),
			roll("+4", "1d20+4"),
			roll("+2", "1d20+2"),
		]);
		expect(read("Deception +7, Insight +6")).toEqual([roll("+7", "1d20+7"), roll("+6", "1d20+6")]);
	});

	it("the ability name inside link text is a cue, the number is clickable", () => {
		const text = "Dexterity +5";
		expect(read(text, { blocked: [{ start: 0, end: 9 }] })).toEqual([roll("+5", "1d20+5")]);
	});

	it("an ability name with no signed number does nothing", () => {
		expect(read("Wisdom (Perception) check, Strength 15-20")).toEqual([]);
	});

	it("the shape N (+N) rolls the signed number only (Q34)", () => {
		expect(read("> : 20 (+10)")).toEqual([roll("+10", "1d20+10")]);
		expect(read("He has a Wisdom score of 18 (+4).")).toEqual([roll("+4", "1d20+4")]);
		expect(read("15 (+2)")).toEqual([roll("+2", "1d20+2")]);
		expect(read("8 (-1)")).toEqual([roll("-1", "1d20-1")]);
	});

	it("the shape accepts sign look-alikes and normalises the tray (REC-08)", () => {
		expect(read("Str 9 (\u22121)")).toEqual([roll("\u22121", "1d20-1")]);
		expect(read("an Intelligence of 2 (\u20134)")).toEqual([roll("\u20134", "1d20-4")]);
		expect(read("Attack: \u22122 to hit")).toEqual([roll("\u22122", "1d20-2")]);
	});

	it("a bare signed number never rolls", () => {
		expect(read("> : +5")).toEqual([]);
		expect(read("- **Proficiency Bonus** +2")).toEqual([]);
		expect(read("100 (-5 ft. speed per 25 damage taken)")).toEqual([]);
		expect(read("(\u201335000 DR to\u201330000 DR)")).toEqual([]);
	});

	it("Save and Mod row cells roll, other rows do not (Q21)", () => {
		expect(read(" +2 ", { rowLabel: "Save" })).toEqual([roll("+2", "1d20+2")]);
		expect(read(" +4 ", { rowLabel: "Mod" })).toEqual([roll("+4", "1d20+4")]);
		expect(read(" -1 ", { rowLabel: "mod" })).toEqual([roll("-1", "1d20-1")]);
		expect(read(" +2 ", { rowLabel: "Picture or other likeness" })).toEqual([]);
		expect(read(" +2 ", { rowLabel: null })).toEqual([]);
		expect(read(" Save ", { rowLabel: "Save" })).toEqual([]);
	});
});

describe("REC-04 recharge", () => {
	it("the whole Recharge text is clickable", () => {
		expect(read("Mind Blast (Recharge 5\u20136)")).toEqual([roll("Recharge 5\u20136", "1d6>=5")]);
		expect(read("(Fiend Form Only; Recharge 5-6)")).toEqual([roll("Recharge 5-6", "1d6>=5")]);
		expect(read("Petrifying Gaze (Recharge 4\u20136)")).toEqual([roll("Recharge 4\u20136", "1d6>=4")]);
		expect(read("Possession (Recharge 6)")).toEqual([roll("Recharge 6", "1d6>=6")]);
	});

	it("the quoted Recharge 5-6 rolls (decision 6)", () => {
		expect(read('For example, "Recharge 5\u20136" in an action')).toEqual([roll("Recharge 5\u20136", "1d6>=5")]);
	});

	it("letters and the explanatory words never roll", () => {
		expect(read("- **Recharge X\u2013Y.** This notation")).toEqual([]);
		expect(read("- **Recharge after a Short or Long Rest.**")).toEqual([]);
		expect(read("Recharges after a Short or Long Rest")).toEqual([]);
	});
});

describe("REC-05 percent chance", () => {
	it("rolls at once", () => {
		expect(read("has a 30 percent chance of knowing")).toEqual([roll("30 percent chance", "1d100<=30")]);
		expect(read("a 10% chance that a character")).toEqual([roll("10% chance", "1d100<=10")]);
		expect(read("is 75 percent likely to be noticed")).toEqual([roll("75 percent likely", "1d100<=75")]);
		expect(read("is 10% likely to be noticed")).toEqual([roll("10% likely", "1d100<=10")]);
		expect(read("a noncumulative 20 percent chance that")).toEqual([roll("20 percent chance", "1d100<=20")]);
	});

	it("a bare percent never rolls", () => {
		expect(read("you receive a 20 percent discount")).toEqual([]);
		expect(read("covers another 20 percent of the skin until 80 percent of the body")).toEqual([]);
	});

	it("cumulative before the number is a partial fill; cumulative is outside the clickable text", () => {
		const text = "it has a cumulative 20 percent chance of not working";
		const [span] = recognise(text);
		expect(span?.kind).toBe("partial-fill");
		expect(span?.tray).toBe("1d100<=20*");
		expect(text.slice(span?.start, span?.end)).toBe("20 percent chance");
		expect(text.slice(span?.cueStart, span?.cueEnd)).toBe("cumulative 20 percent chance");
		expect(read("there's a cumulative 25% chance")).toEqual([partial("25% chance", "1d100<=25*")]);
	});

	it("cumulative between percent and chance is inside the clickable text", () => {
		expect(read("there is a 10 percent cumulative chance that you")).toEqual([
			partial("10 percent cumulative chance", "1d100<=10*"),
		]);
		expect(read("there is 10 percent cumulative chance that you")).toEqual([
			partial("10 percent cumulative chance", "1d100<=10*"),
		]);
	});

	it("cumulative without a percent chance does nothing", () => {
		// The `-1 penalty` is the REC-12 penalty partial fill; `cumulative` itself does nothing.
		expect(read("a cumulative -1 penalty to the AC")).toEqual([partial("-1 penalty", "1d20-1+")]);
		expect(read("This condition is cumulative")).toEqual([]);
	});
});

describe("REC-09 DC", () => {
	it("only DC N is clickable, in all contexts", () => {
		expect(read("DC 15 Wisdom (Perception) check")).toEqual([roll("DC 15", "1d20>=15")]);
		expect(read("**DC 15** Wisdom (Perception) check")).toEqual([roll("DC 15", "1d20>=15")]);
		expect(read("Saving Throw: DC 18, each creature")).toEqual([roll("DC 18", "1d20>=18")]);
		expect(read("(escape DC 12)")).toEqual([roll("DC 12", "1d20>=12")]);
		expect(read("**DC 10**: Planar vortices")).toEqual([roll("DC 10", "1d20>=10")]);
		expect(read("DC 8 saving throw")).toEqual([roll("DC 8", "1d20>=8")]);
	});

	it("DC N plus and DC N + are partial fills", () => {
		expect(read("(DC 8 plus your Dexterity modifier)")).toEqual([partial("DC 8", "1d20>=8+")]);
		expect(read("(DC 8 + your Dexterity modifier)")).toEqual([partial("DC 8", "1d20>=8+")]);
		expect(read("DC 5 Plus the damage taken")).toEqual([partial("DC 5", "1d20>=5+")]);
	});

	it("DC equals N plus never rolls", () => {
		expect(read("the DC equals 8 plus your Dexterity modifier")).toEqual([]);
		expect(read("the DC equals 8 + your proficiency bonus")).toEqual([]);
	});
});

describe("REC-12 +N bonus", () => {
	it("every +N bonus is a partial fill; the clickable text is the number and bonus", () => {
		expect(read("initiative with a +8 bonus. On its turn")).toEqual([partial("+8 bonus", "1d20+8+")]);
		expect(read("you have a +1 bonus to attack and damage rolls")).toEqual([partial("+1 bonus", "1d20+1+")]);
		expect(read("You have a +1 bonus to AC while wearing")).toEqual([partial("+1 bonus", "1d20+1+")]);
		expect(read("a +1 bonus per 50 gp spent")).toEqual([partial("+1 bonus", "1d20+1+")]);
		expect(read("- Arcane spellcasters gain a +6 bonus.")).toEqual([partial("+6 bonus", "1d20+6+")]);
		expect(read("a +10 bonus for high magic campaigns")).toEqual([partial("+10 bonus", "1d20+10+")]);
	});

	it("a negative bonus and look-alike signs normalise in the tray", () => {
		expect(read("a -2 bonus")).toEqual([partial("-2 bonus", "1d20-2+")]);
		expect(read("a \u22122 bonus")).toEqual([partial("\u22122 bonus", "1d20-2+")]);
	});

	it("+N bonus to hit rolls at once and is never the partial fill", () => {
		expect(read("a +5 bonus to hit")).toEqual([roll("+5", "1d20+5")]);
	});

	it("bonuses and other words are not the phrase", () => {
		expect(read("gain +2 bonuses to rolls")).toEqual([]);
		expect(read("suffer -2 penalties to rolls")).toEqual([]);
	});

	it("every -N penalty is a partial fill like +N bonus (decided with c029)", () => {
		expect(read("apply a -10 penalty for low magic campaigns")).toEqual([partial("-10 penalty", "1d20-10+")]);
		expect(read("takes a -2 penalty on attack rolls")).toEqual([partial("-2 penalty", "1d20-2+")]);
		expect(read("-3 penalty to hit")).toEqual([partial("-3 penalty", "1d20-3+")]);
	});

	it("penalty accepts the sign look-alikes and normalises the tray", () => {
		expect(read("\u22125 penalty to passive Wisdom")).toEqual([partial("\u22125 penalty", "1d20-5+")]);
		expect(read("a \u20132 penalty on rolls")).toEqual([partial("\u20132 penalty", "1d20-2+")]);
	});

	it("a bonus and a penalty in one sentence both fill the tray (c029 shape)", () => {
		expect(read("a -10 penalty for low magic campaigns or a +10 bonus for high magic campaigns")).toEqual([
			partial("-10 penalty", "1d20-10+"),
			partial("+10 bonus", "1d20+10+"),
		]);
	});

	it("a sign that is an operator before penalty is not read as a sign", () => {
		expect(read("deals 1d6 -1 penalty")).toEqual([roll("1d6 -1", "1d6 -1")]);
	});

	it("a penalty partial fill is incomplete and completes with a digit", () => {
		expect(evaluate("1d20-10+").status).toBe("incomplete");
		expect(evaluate("1d20-10+3").status).toBe("ok");
	});

	it("a sign that is an operator after an operand is not read as a sign", () => {
		const text = "deals 1d6 +1 bonus damage";
		expect(read(text)).toEqual([roll("1d6 +1", "1d6 +1")]);
	});
});

describe("REC-13 attack bonus is +N and modifier of +N", () => {
	it("the signed number after the four phrases rolls 1d20+N (real vault lines)", () => {
		expect(read("the spell save DC is 15, and the attack bonus is +7.")).toEqual([roll("+7", "1d20+7")]);
		expect(read("The spell's saving throw DC is 13, and its attack bonus is +5.")).toEqual([roll("+5", "1d20+5")]);
		expect(read("with an attack bonus of +9. On a hit")).toEqual([roll("+9", "1d20+9")]);
		expect(read("a [[skill/Sleight of Hand|Sleight of Hand]] skill modifier of +2.")).toEqual([roll("+2", "1d20+2")]);
		expect(read("saving throw modifier is \u22122, and the Wizard's")).toEqual([roll("\u22122", "1d20-2")]);
	});

	it("matches case-insensitively, with emphasis between the words and the number (PE-07)", () => {
		expect(read("Attack Bonus Is +4")).toEqual([roll("+4", "1d20+4")]);
		expect(read("its **attack bonus is** +4")).toEqual([roll("+4", "1d20+4")]);
		expect(read("a modifier of **+3**")).toEqual([roll("+3", "1d20+3")]);
	});

	it("stays plain when the exact phrase is missing", () => {
		expect(read("spell attack bonus +9")).toEqual([]);
		expect(read("The kobolds' Wisdom modifier is\u20132, but")).toEqual([]);
		expect(read("add your Wisdom modifier + 2 for proficiency")).toEqual([]);
		expect(read("a maximum bonus of +10")).toEqual([]);
		expect(read("a saving throw bonus is +3")).toEqual([]);
		expect(read("the attack bonuses of +3")).toEqual([]);
	});

	it("the phrase never rolls a number that is part of a larger shape", () => {
		expect(read("the attack bonus is +2d6")).toEqual([roll("2d6", "2d6")]);
	});
});

describe("REC-14 a formula followed by + or plus and a word fills the tray", () => {
	it("+ and a word: the tray gets the formula without spaces and a final +", () => {
		expect(read("Hit: 1d10 + 3 + the spell's level Slashing damage")).toEqual([partial("1d10 + 3", "1d10+3+")]);
		expect(read("deals 1d6 + PB fire damage")).toEqual([partial("1d6", "1d6+")]);
		expect(read("| d100 + Days | Result |")).toEqual([partial("d100", "d100+")]);
	});

	it("plus and a word fills the tray the same way, in any case", () => {
		expect(read("heals 2d8 plus your spellcasting ability modifier")).toEqual([partial("2d8", "2d8+")]);
		expect(read("2d6 + 2 plus your Strength modifier")).toEqual([partial("2d6 + 2", "2d6+2+")]);
		expect(read("1d10 PLUS your Fighter level")).toEqual([partial("1d10", "1d10+")]);
	});

	it("markup between the sign and the word does not matter", () => {
		expect(read("1d10 plus your [[class/Ranger|Ranger]] level")).toEqual([partial("1d10", "1d10+")]);
		expect(read("1d6 + **PB** damage")).toEqual([partial("1d6", "1d6+")]);
	});

	it("keeps the printed signs of the formula and drops only the spaces around them", () => {
		expect(read("(1d8 + 2) \u00D7 10 + half your level")).toEqual([partial("(1d8 + 2) \u00D7 10", "(1d8+2)\u00D710+")]);
	});

	it("the fill is incomplete and completes with a digit", () => {
		expect(evaluate("1d8+3+").status).toBe("incomplete");
		expect(evaluate("1d8+3+4").status).toBe("ok");
		expect(evaluate("(1d8+2)\u00D710+").status).toBe("incomplete");
	});

	it("is not a word operand: a number, a unit or a parenthesis after the sign rolls at once", () => {
		expect(read("1d4 + 1 (to a minimum score of 1)")).toEqual([roll("1d4 + 1", "1d4 + 1")]);
		expect(read("1d6 + 5 ft.")).toEqual([roll("1d6 + 5", "1d6 + 5")]);
		expect(read("2d6 plus 3 damage")).toEqual([roll("2d6", "2d6")]);
	});

	it("is not a word operand: a sentence that continues without + or plus", () => {
		expect(read("1d6 fire damage")).toEqual([roll("1d6", "1d6")]);
		expect(read("1d10 \u00D7 10 hours")).toEqual([roll("1d10 \u00D7 10", "1d10 \u00D7 10")]);
		expect(read("1d8 times the level")).toEqual([roll("1d8", "1d8")]);
		expect(read("1d6 or your level")).toEqual([roll("1d6", "1d6")]);
	});

	it("is not a word operand: a dangling + at the end of a cell or line, or other operators", () => {
		expect(read("| d100 + | Result |")).toEqual([roll("d100", "d100")]);
		expect(read("1d6 +")).toEqual([roll("1d6", "1d6")]);
		expect(read("1d6 - the level")).toEqual([roll("1d6", "1d6")]);
		expect(read("1d6 minus your level")).toEqual([roll("1d6", "1d6")]);
		expect(read("1d6 \u00D7 your level")).toEqual([roll("1d6", "1d6")]);
	});

	it("is not a word operand: a sign glued to the word has no whitespace", () => {
		expect(read("1d6+PB damage")).toEqual([roll("1d6", "1d6")]);
	});

	it("DC N plus stays the DC rule and the formula after it is its own span", () => {
		expect(read("(DC 8 plus your Dexterity modifier)")).toEqual([partial("DC 8", "1d20>=8+")]);
	});

	it("a +N bonus after a word-operand formula fills independently (REC-12 and REC-14 meet)", () => {
		expect(read("1d6 + 2 plus a +1 bonus")).toEqual([partial("1d6 + 2", "1d6+2+"), partial("+1 bonus", "1d20+1+")]);
	});
});

describe("REC-01 case of the d", () => {
	it("a dice term with a count is case-insensitive", () => {
		expect(read("roll 1D20 now")).toEqual([roll("1D20", "1D20")]);
		expect(read("deals 2D6 damage")).toEqual([roll("2D6", "2D6")]);
	});

	it("a dice term with no count needs a lowercase d", () => {
		expect(read("roll a d20")).toEqual([roll("d20", "d20")]);
		expect(read("#### D13. Courtyard")).toEqual([]);
		expect(read("areas D7, D8, and D9")).toEqual([]);
		expect(read("No D20 Test is needed")).toEqual([]);
		expect(read("| D8 | Name |")).toEqual([]);
		expect(read("D4, D6, D8, D10")).toEqual([]);
	});

	it("a capital D term inside a formula chain is not an operand, so it reads as a word (REC-14)", () => {
		expect(read("2d6 + D6")).toEqual([partial("2d6", "2d6+")]);
	});
});

describe("overlap order and invariants", () => {
	it("cue spans first, formula runs in the gaps", () => {
		expect(read("there is 10 percent cumulative chance that you instead age by 1d6 + 6 years")).toEqual([
			partial("10 percent cumulative chance", "1d100<=10*"),
			roll("1d6 + 6", "1d6 + 6"),
		]);
		expect(read("Attack: +4, reach 5 ft. Hit: 4 (1d4 + 2) bludgeoning damage.")).toEqual([
			roll("+4", "1d20+4"),
			roll("1d4 + 2", "1d4 + 2"),
		]);
	});

	it("two rules matching the same number give one span", () => {
		expect(read("Melee Attack: +4 to hit")).toEqual([roll("+4", "1d20+4")]);
	});

	it("a span in blocked text is dropped; its words can still be a cue (REC-11)", () => {
		expect(read("1d6", { blocked: [{ start: 0, end: 3 }] })).toEqual([]);
		expect(read("+1 Weapon", { blocked: [{ start: 0, end: 9 }] })).toEqual([]);
		expect(read("DC 15", { blocked: [{ start: 3, end: 5 }] })).toEqual([]);
	});

	it("spans are sorted, inside the text and never overlap", () => {
		const texts = [
			"Attack: +4 to hit, +5 bonus, DC 12 plus 1d6 + 2, Recharge 5-6, 30 percent chance, 15 (+2) and Dexterity +3",
			"(1d6 + 1) \u00D7 10 gp, 2d8 or 2d12, d6;d8, 1d4\u20131d6",
		];
		for (const text of texts) {
			const spans = recognise(text);
			expect(spans.length).toBeGreaterThan(3);
			let previousEnd = -1;
			for (const s of spans) {
				expect(s.start).toBeGreaterThanOrEqual(previousEnd);
				expect(s.end).toBeGreaterThan(s.start);
				expect(s.end).toBeLessThanOrEqual(text.length);
				expect(s.cueStart).toBeLessThanOrEqual(s.start);
				expect(s.cueEnd).toBeGreaterThanOrEqual(s.end);
				previousEnd = s.end;
			}
		}
	});

	it("never throws on odd input (REC-07)", () => {
		const odd = ["", " ", "\uFFFC\uFFFC", "((((", "))))", "d", "1d", "DC", "+", "(+)", "\n\n", "%%", "$$", "^", "1d6\u0000"];
		for (const text of odd) {
			expect(() => recognise(text), JSON.stringify(text)).not.toThrow();
		}
	});
});
