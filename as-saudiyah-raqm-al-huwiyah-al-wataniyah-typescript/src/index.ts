/**
 * # National Identification Number — Saudi Arabia
 *
 * Validate the National Identification Number of Saudi Arabia (رقم الهوية الوطنية (Raqm Al-Huwiyah
 * Al-Wataniyah)).
 *
 * Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and
 * the last digit is a check digit under the Luhn algorithm: counting from the right, every second
 * digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of
 * 10.
 *
 * **Where to find it:** Printed on the National ID Card for citizens and on the iqama residence
 * permit for residents, and used for Absher, Tawakkalna and health-service sign-in.
 *
 * | | |
 * |---|---|
 * | Country | Saudi Arabia (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)), ISO 3166 code `SA` |
 * | Identifier | National Identification Number |
 * | Native name | رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) |
 * | Check digit | yes, verified by this package |
 *
 * ## Format
 *
 * Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and
 * the last digit is a check digit under the Luhn algorithm: counting from the right, every second
 * digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of
 * 10.
 *
 * ## Validation rules
 *
 * Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Structure"`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 * - `"Checksum"`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * ## Example
 *
 * ```ts
 * import { validate, AsSaudiyahRaqmAlHuwiyahAlWataniyah } from "@publicprojects/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-typescript";
 *
 * validate("1000000008"); // { valid: true }
 * AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008").value; // "1000000008"
 * ```
 *
 * This package is the TypeScript twin of the Rust crate `as-saudiyah-raqm-al-huwiyah-al-wataniyah`:
 * same rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 *
 * - `"Characters"`: reported for a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: reported for too few or too many characters once separators are removed.
 * - `"Checksum"`: reported for the check digit or check letter does not match the rest of the number, which usually means a typing mistake.
 * - `"Date"`: never reported by this identifier.
 * - `"Structure"`: reported for a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. Suitable for a log line or as the basis of a user-facing message; it never contains
 * any part of the input.
 *
 * @example
 * ```ts
 * ERROR_MESSAGES.Checksum; // "the check digit or check letter does not match"
 * ```
 */
export const ERROR_MESSAGES: Readonly<Record<ErrorKind, string>> = Object.freeze({
    Characters: "characters that cannot appear in this identifier",
    Length: "the wrong number of characters",
    Checksum: "the check digit or check letter does not match",
    Date: "an embedded date that is not a real calendar date",
    Structure: "a structural rule of the scheme is broken",
});

/**
 * The result of {@link validate}: valid, or invalid with the first rule broken.
 */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * Thrown by {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 *
 * @example
 * ```ts
 * try {
 *     AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("§000000008");
 * } catch (error) {
 *     if (error instanceof IdentifierError) error.kind; // "Characters"
 * }
 * ```
 */
export class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;

    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind) {
        super(ERROR_MESSAGES[kind]);
        this.name = "IdentifierError";
        this.kind = kind;
    }
}

/** The one valid result, shared because it carries no data. */
const VALID: ValidationResult = Object.freeze({ valid: true });

/**
 * A value that is not a string is a programming error, not invalid data, so it throws.
 *
 * @throws TypeError when `value` is not a string.
 */
function requireString(value: unknown, name: string): string {
    if (typeof value !== "string") {
        throw new TypeError(`${name}: expected a string, got ${typeof value}`);
    }
    return value;
}

/**
 * Validates a National Identification Number (Saudi Arabia).
 *
 * Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.
 *
 * The value is first reduced to its {@link compact} form; the rules then run in order and the
 * first one broken is returned. The errors this identifier can report, in that order:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Structure"`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 * - `"Checksum"`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @returns `{ valid: true }`, or `{ valid: false, error }` naming the first rule broken. A
 *   valid value is well formed; it is not proof that the identifier was issued.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("1000000008"); // { valid: true }
 * validate("§000000008"); // { valid: false, error: "Characters" }
 * ```
 */
export function validate(value: string): ValidationResult {
    // Separators are removed first, then the identifier's own rules run on what remains.
    const error = validateCompact(compactUnchecked(requireString(value, "validate")));
    return error === null ? VALID : Object.freeze({ valid: false, error });
}

/**
 * True when {@link validate} accepts the identifier. Use it where only a yes or no is needed,
 * such as filtering a list; use {@link validate} when the reason matters.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * isValid("1000000008"); // true
 * isValid(""); // false
 * ```
 */
export function isValid(value: string): boolean {
    return validateCompact(compactUnchecked(requireString(value, "isValid"))) === null;
}

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * {@link validate} calls this first, and {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah} stores its result. It never fails on
 * a string: validation, not normalization, decides whether a value is acceptable. Applying it
 * twice gives the same result as applying it once.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("1000000008"); // "1000000008"
 * ```
 */
export function compact(value: string): string {
    return compactUnchecked(requireString(value, "compact"));
}

/**
 * A National Identification Number (Saudi Arabia) that has passed {@link validate}, held in its
 * {@link compact} form.
 *
 * The constructor is private: the only ways to make one are {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse} and
 * {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse}, and both validate first, so holding a `AsSaudiyahRaqmAlHuwiyahAlWataniyah` proves the value
 * is well formed. Two spellings of one identifier give equal values.
 *
 * @example
 * ```ts
 * const id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008");
 * id.value; // "1000000008"
 * String(id); // "1000000008"
 * JSON.stringify({ id }); // "{\"id\":\"1000000008\"}"
 * ```
 */
export class AsSaudiyahRaqmAlHuwiyahAlWataniyah {
    readonly #value: string;

    private constructor(value: string) {
        this.#value = value;
    }

    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @param value - The identifier as typed or stored.
     * @returns The validated identifier.
     * @throws {@link IdentifierError} naming the first rule broken; see {@link validate}.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008").value; // "1000000008"
     * ```
     */
    static parse(value: string): AsSaudiyahRaqmAlHuwiyahAlWataniyah {
        const normalized = compactUnchecked(requireString(value, "AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse"));
        const error = validateCompact(normalized);
        if (error !== null) throw new IdentifierError(error);
        return new AsSaudiyahRaqmAlHuwiyahAlWataniyah(normalized);
    }

    /**
     * Like {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse}, but returns `undefined` instead of throwing for an invalid
     * value.
     *
     * @param value - The identifier as typed or stored.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse("§000000008"); // undefined
     * ```
     */
    static tryParse(value: string): AsSaudiyahRaqmAlHuwiyahAlWataniyah | undefined {
        const normalized = compactUnchecked(requireString(value, "AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse"));
        return validateCompact(normalized) === null ? new AsSaudiyahRaqmAlHuwiyahAlWataniyah(normalized) : undefined;
    }

    /** The identifier in its {@link compact} form. */
    get value(): string {
        return this.#value;
    }

    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean {
        return other instanceof AsSaudiyahRaqmAlHuwiyahAlWataniyah && this.#value === other.#value;
    }

    /** The {@link compact} form, without separators. */
    toString(): string {
        return this.#value;
    }

    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string {
        return this.#value;
    }
}

// ---------------------------------------------------------------------------------------------
// The validator. It receives the compact form and applies the scheme's rules in order,
// returning the first rule broken, or null when every rule passes. It returns exactly what the
// Rust crate's validator returns for the same input.

function validateCompact(s: string): ErrorKind | null {
    // Both the national ID and the iqama are ten digits.
    const e = checkDigits(s, [10]);
    if (e) return e;
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (!s.startsWith("1") && !s.startsWith("2")) return "Structure";
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return luhnValid(s) ? null : "Checksum";
}

/** Separators removed; see the exported `compact`. */
function compactUnchecked(value: string): string {
    return stripSeparators(value);
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no runtime dependencies.

/** The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched. */
function stripSeparators(value: string): string {
    return value.replace(/[ .\-/]/g, "");
}

/** True when `s` is non-empty and every character is an ASCII digit. */
function isDigits(s: string): boolean {
    return /^[0-9]+$/.test(s);
}

/**
 * Every character a digit (else `"Characters"`), and one of the allowed lengths (else
 * `"Length"`); `null` when both hold.
 */
function checkDigits(s: string, lengths: readonly number[]): ErrorKind | null {
    if (!isDigits(s)) return "Characters";
    if (!lengths.includes(s.length)) return "Length";
    return null;
}

/** True when `digits` (check digit last) passes the Luhn check (ISO/IEC 7812-1). */
function luhnValid(digits: string): boolean {
    if (!isDigits(digits)) return false;
    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
        let d = digits.charCodeAt(digits.length - 1 - i) - 48;
        if (i % 2 === 1) {
            d *= 2;
            if (d > 9) d -= 9;
        }
        sum += d;
    }
    return sum % 10 === 0;
}
