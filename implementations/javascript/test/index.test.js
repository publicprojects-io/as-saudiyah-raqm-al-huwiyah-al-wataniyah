import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { AsSaudiyahRaqmAlHuwiyahAlWataniyah, compact, ERROR_MESSAGES, IdentifierError, isValid, validate } from "../src/index.js";

/** @typedef {import("../src/index.js").ValidationResult} ValidationResult */

/**
 * Every worked example in spec/index.md, with its documented result.
 *
 * @type {ReadonlyArray<readonly [string, ValidationResult]>}
 */
const WORKED = [
    ["1000000008", { valid: true }],
    ["108765432", { valid: false, error: "Length" }],
    ["10876543x2", { valid: false, error: "Characters" }],
    ["0000000008", { valid: false, error: "Structure" }],
    ["2000000008", { valid: false, error: "Checksum" }],
    ["§000000008", { valid: false, error: "Characters" }],
];

describe("@publicprojects/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-javascript", () => {
    test("the documented example is valid, and every constructor agrees with validate", () => {
        assert.deepEqual(validate("1000000008"), { valid: true });
        assert.equal(isValid("1000000008"), true);
        const id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008");
        assert.equal(id.value, compact("1000000008"));
        assert.equal(id.value, "1000000008");
        assert.equal(String(id), id.value);
        assert.equal(JSON.parse(JSON.stringify(id)), id.value);
        assert.equal(AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse("1000000008")?.equals(id), true);
        assert.equal(AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(compact("1000000008")).equals(id), true);
        assert.equal(id.equals(null), false);
        assert.equal(id.equals(undefined), false);
        assert.equal(id.equals(id.value), false);
        assert.equal(id.equals({}), false);
    });

    for (const [value, expected] of WORKED) {
        test(`worked example ${JSON.stringify(value)}`, () => {
            assert.deepEqual(validate(value), expected);
            assert.equal(isValid(value), expected.valid);
            if (expected.valid) {
                assert.equal(AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(value).value, compact(value));
            } else {
                assert.throws(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(value), { name: "IdentifierError", kind: expected.error });
                assert.equal(AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse(value), undefined);
            }
        });
    }

    test("compact is idempotent, and validating a value or its compact form agrees", () => {
        for (const [value] of WORKED) {
            const once = compact(value);
            assert.equal(compact(once), once);
            assert.deepEqual(validate(once), validate(value));
        }
    });

    test("validation is total: no string throws", () => {
        const example = [..."1000000008"];
        for (let i = 0; i < example.length; i++) {
            for (const replacement of ["é", "€", "𝟘", "\u0000", "a", "Z", "-", " "]) {
                const chars = [...example];
                chars[i] = replacement;
                assert.doesNotThrow(() => validate(chars.join("")));
                assert.doesNotThrow(() => compact(chars.join("")));
            }
        }
        for (let i = 0; i + 1 < example.length; i++) {
            for (const replacement of ["é", "ß", "Ñ", "𝟘"]) {
                const chars = [...example];
                chars.splice(i, 2, replacement);
                assert.doesNotThrow(() => validate(chars.join("")));
            }
        }
        for (let n = 0; n < 40; n++) {
            for (const c of ["0", "9", "A", "é", "€", "§"]) {
                assert.doesNotThrow(() => validate(c.repeat(n)));
            }
        }
        // A lone surrogate is a JavaScript string too.
        assert.doesNotThrow(() => validate("\ud800" + "1000000008"));
    });

    test("errors name the rule and never echo the input", () => {
        assert.deepEqual(validate("§000000008"), { valid: false, error: "Characters" });
        assert.throws(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("§000000008"), IdentifierError);
        try {
            AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("§000000008");
            assert.fail("expected an IdentifierError");
        } catch (error) {
            assert.ok(error instanceof IdentifierError);
            assert.equal(error.kind, "Characters");
            assert.equal(error.message, ERROR_MESSAGES.Characters);
            assert.equal(error.message.includes("§"), false);
        }
        assert.equal(AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse("§000000008"), undefined);
        assert.equal(ERROR_MESSAGES.Checksum, "the check digit or check letter does not match");
        assert.equal(Object.isFrozen(ERROR_MESSAGES), true);
    });

    test("a value that is not a string is a programming error", () => {
        // @ts-expect-error: a number is not a string.
        assert.throws(() => validate(42), { name: "TypeError", message: /^validate:/ });
        // @ts-expect-error: a number is not a string.
        assert.throws(() => isValid(42), { name: "TypeError", message: /^isValid:/ });
        // @ts-expect-error: null is not a string.
        assert.throws(() => compact(null), { name: "TypeError", message: /^compact:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(undefined), { name: "TypeError", message: /^AsSaudiyahRaqmAlHuwiyahAlWataniyah\.parse:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse(undefined), { name: "TypeError", message: /^AsSaudiyahRaqmAlHuwiyahAlWataniyah\.tryParse:/ });
    });

    test("the constructor is private", () => {
        // @ts-expect-error: the constructor is private.
        assert.throws(() => new AsSaudiyahRaqmAlHuwiyahAlWataniyah(Symbol("AsSaudiyahRaqmAlHuwiyahAlWataniyah"), "1000000008"), TypeError);
    });
});

describe("@publicprojects/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-javascript: scheme-specific cases", () => {
    test("covers worked cases", () => {
        assert.deepEqual(validate("0000000008"), { valid: false, error: "Structure" });
        assert.deepEqual(validate("2000000008"), { valid: false, error: "Checksum" });
    });
});
