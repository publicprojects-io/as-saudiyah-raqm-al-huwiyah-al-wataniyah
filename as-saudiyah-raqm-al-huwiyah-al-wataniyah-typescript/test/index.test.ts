import { describe, expect, test } from "vitest";

import { compact, ERROR_MESSAGES, IdentifierError, isValid, validate, AsSaudiyahRaqmAlHuwiyahAlWataniyah, type ValidationResult } from "../src/index.js";

/** Every worked example in spec/index.md, with its documented result. */
const WORKED: ReadonlyArray<readonly [string, ValidationResult]> = [
    ["1000000008", { valid: true }],
    ["108765432", { valid: false, error: "Length" }],
    ["10876543x2", { valid: false, error: "Characters" }],
    ["0000000008", { valid: false, error: "Structure" }],
    ["2000000008", { valid: false, error: "Checksum" }],
    ["§000000008", { valid: false, error: "Characters" }],
];

describe("@publicprojects/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-typescript", () => {
    test("the documented example is valid, and every constructor agrees with validate", () => {
        expect(validate("1000000008")).toEqual({ valid: true });
        expect(isValid("1000000008")).toBe(true);
        const id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008");
        expect(id.value).toBe(compact("1000000008"));
        expect(id.value).toBe("1000000008");
        expect(String(id)).toBe(id.value);
        expect(JSON.parse(JSON.stringify(id))).toBe(id.value);
        expect(AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse("1000000008")?.equals(id)).toBe(true);
        expect(id.equals(id)).toBe(true);
        expect(id.equals(AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(compact("1000000008")))).toBe(true);
        expect(id.equals(null)).toBe(false);
        expect(id.equals(undefined)).toBe(false);
        expect(id.equals(id.value)).toBe(false);
        expect(id.equals({})).toBe(false);
    });

    test.each(WORKED)("worked example %j", (value, expected) => {
        expect(validate(value)).toEqual(expected);
        expect(isValid(value)).toBe(expected.valid);
        if (expected.valid) {
            expect(AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(value).value).toBe(compact(value));
        } else {
            expect(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(value)).toThrow(IdentifierError);
            try {
                AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(value);
            } catch (error) {
                expect((error as IdentifierError).kind).toBe(expected.error);
            }
            expect(AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse(value)).toBeUndefined();
        }
    });

    test("compact is idempotent, and validating a value or its compact form agrees", () => {
        for (const [value] of WORKED) {
            const once = compact(value);
            expect(compact(once)).toBe(once);
            expect(validate(once)).toEqual(validate(value));
        }
    });

    test("validation is total: no string throws", () => {
        const example = [..."1000000008"];
        for (let i = 0; i < example.length; i++) {
            for (const replacement of ["é", "€", "𝟘", "\u0000", "a", "Z", "-", " "]) {
                const chars = [...example];
                chars[i] = replacement;
                expect(() => validate(chars.join(""))).not.toThrow();
                expect(() => compact(chars.join(""))).not.toThrow();
            }
        }
        for (let i = 0; i + 1 < example.length; i++) {
            for (const replacement of ["é", "ß", "Ñ"]) {
                const chars = [...example];
                chars.splice(i, 2, replacement);
                expect(() => validate(chars.join(""))).not.toThrow();
            }
        }
        for (let n = 0; n < 40; n++) {
            for (const c of ["0", "9", "A", "é", "€", "§"]) {
                expect(() => validate(c.repeat(n))).not.toThrow();
            }
        }
        expect(() => validate("\ud800" + "1000000008")).not.toThrow();
    });

    test("errors name the rule and never echo the input", () => {
        const result = validate("§000000008");
        expect(result).toEqual({ valid: false, error: "Characters" });
        expect(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("§000000008")).toThrow(IdentifierError);
        try {
            AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("§000000008");
        } catch (error) {
            expect(error).toBeInstanceOf(IdentifierError);
            expect((error as IdentifierError).kind).toBe("Characters");
            expect((error as IdentifierError).message).toBe(ERROR_MESSAGES.Characters);
            expect((error as IdentifierError).message).not.toContain("§");
        }
        expect(AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse("§000000008")).toBeUndefined();
        expect(ERROR_MESSAGES.Checksum).toBe("the check digit or check letter does not match");
        expect(Object.isFrozen(ERROR_MESSAGES)).toBe(true);
    });

    test("a value that is not a string is a programming error", () => {
        expect(() => validate(42 as unknown as string)).toThrow(/^validate:/);
        expect(() => isValid(42 as unknown as string)).toThrow(/^isValid:/);
        expect(() => compact(null as unknown as string)).toThrow(/^compact:/);
        expect(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(undefined as unknown as string)).toThrow(/^AsSaudiyahRaqmAlHuwiyahAlWataniyah\.parse:/);
        expect(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse(undefined as unknown as string)).toThrow(/^AsSaudiyahRaqmAlHuwiyahAlWataniyah\.tryParse:/);
    });
});

describe("@publicprojects/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-typescript: scheme-specific cases", () => {
    test("covers worked cases", () => {
        expect(validate("0000000008")).toEqual({ valid: false, error: "Structure" });
        expect(validate("2000000008")).toEqual({ valid: false, error: "Checksum" });
    });
});
