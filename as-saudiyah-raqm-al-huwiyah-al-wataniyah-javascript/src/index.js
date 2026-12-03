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
 * ```js
 * import { validate, AsSaudiyahRaqmAlHuwiyahAlWataniyah } from "@publicprojects/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-javascript";
 *
 * validate("1000000008"); // { valid: true }
 * AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008").value; // "1000000008"
 * ```
 *
 * This package is the JavaScript twin of the Rust crate `as-saudiyah-raqm-al-huwiyah-al-wataniyah`:
 * same rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @module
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
 *
 * @typedef {"Characters" | "Length" | "Checksum" | "Date" | "Structure"} ErrorKind
 */

/**
 * The result of {@link validate}: valid, or invalid with the first rule broken.
 *
 * @typedef {{ readonly valid: true } | { readonly valid: false; readonly error: ErrorKind }} ValidationResult
 */

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. Suitable for a log line or as the basis of a user-facing message; it never contains
 * any part of the input.
 *
 * @example
 * ```js
 * ERROR_MESSAGES.Checksum; // "the check digit or check letter does not match"
 * ```
 *
 * @type {Readonly<Record<ErrorKind, string>>}
 */
export const ERROR_MESSAGES = Object.freeze({
    Characters: "characters that cannot appear in this identifier",
    Length: "the wrong number of characters",
    Checksum: "the check digit or check letter does not match",
    Date: "an embedded date that is not a real calendar date",
    Structure: "a structural rule of the scheme is broken",
});

/**
 * Thrown by {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 *
 * @example
 * ```js
 * try {
 *     AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("§000000008");
 * } catch (error) {
 *     if (error instanceof IdentifierError) error.kind; // "Characters"
 * }
 * ```
 */
export class IdentifierError extends Error {
    /**
     * @param {ErrorKind} kind - The rule the value broke.
     */
    constructor(kind) {
        super(ERROR_MESSAGES[kind]);
        this.name = "IdentifierError";
        /**
         * The rule the value broke.
         *
         * @readonly
         * @type {ErrorKind}
         */
        this.kind = kind;
    }
}

/**
 * The one valid result, shared because it carries no data.
 *
 * @type {ValidationResult}
 */
const VALID = Object.freeze({ valid: true });

/**
 * A value that is not a string is a programming error, not invalid data, so it throws.
 *
 * @param {unknown} value - The argument to check.
 * @param {string} name - The function name, for the error message.
 * @returns {string} The value, now known to be a string.
 * @throws {TypeError} when `value` is not a string.
 */
function requireString(value, name) {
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
 * @example
 * ```js
 * validate("1000000008"); // { valid: true }
 * validate("§000000008"); // { valid: false, error: "Characters" }
 * ```
 *
 * @param {string} value - The identifier as typed or stored, with or without separators.
 * @returns {ValidationResult} `{ valid: true }`, or `{ valid: false, error }` naming the first
 *   rule broken. A valid value is well formed; it is not proof that the identifier was issued.
 * @throws {TypeError} when `value` is not a string.
 */
export function validate(value) {
    // Separators are removed first, then the identifier's own rules run on what remains.
    const error = validateCompact(compactUnchecked(requireString(value, "validate")));
    return error === null ? VALID : Object.freeze({ valid: false, error });
}

/**
 * True when {@link validate} accepts the identifier. Use it where only a yes or no is needed,
 * such as filtering a list; use {@link validate} when the reason matters.
 *
 * @example
 * ```js
 * isValid("1000000008"); // true
 * isValid(""); // false
 * ```
 *
 * @param {string} value - The identifier as typed or stored.
 * @returns {boolean} Whether the identifier is well formed.
 * @throws {TypeError} when `value` is not a string.
 */
export function isValid(value) {
    return validateCompact(compactUnchecked(requireString(value, "isValid"))) === null;
}

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * {@link validate} calls this first, and {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah} stores its result. It never fails on
 * a string: validation, not normalization, decides whether a value is acceptable. Applying it
 * twice gives the same result as applying it once.
 *
 * @example
 * ```js
 * compact("1000000008"); // "1000000008"
 * ```
 *
 * @param {string} value - The identifier as typed or stored.
 * @returns {string} The compact form.
 * @throws {TypeError} when `value` is not a string.
 */
export function compact(value) {
    return compactUnchecked(requireString(value, "compact"));
}

/** Proves that a call to the {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah} constructor comes from this module. */
const CONSTRUCT = Symbol("AsSaudiyahRaqmAlHuwiyahAlWataniyah");

/**
 * A National Identification Number (Saudi Arabia) that has passed {@link validate}, held in its
 * {@link compact} form.
 *
 * The constructor is private: the only ways to make one are {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse} and
 * {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse}, and both validate first, so holding a `AsSaudiyahRaqmAlHuwiyahAlWataniyah` proves the value
 * is well formed. Two spellings of one identifier give equal values.
 *
 * @example
 * ```js
 * const id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008");
 * id.value; // "1000000008"
 * String(id); // "1000000008"
 * JSON.stringify({ id }); // "{\"id\":\"1000000008\"}"
 * ```
 */
export class AsSaudiyahRaqmAlHuwiyahAlWataniyah {
    /** @type {string} */
    #value;

    /**
     * Private: use {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse} or {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse}.
     *
     * @private
     * @param {symbol} token - The module's private construction token.
     * @param {string} value - The compact form of a valid identifier.
     * @throws {TypeError} when called from outside this module.
     */
    constructor(token, value) {
        if (token !== CONSTRUCT) {
            throw new TypeError("AsSaudiyahRaqmAlHuwiyahAlWataniyah: use AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse or AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse");
        }
        this.#value = value;
    }

    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @example
     * ```js
     * AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008").value; // "1000000008"
     * ```
     *
     * @param {string} value - The identifier as typed or stored.
     * @returns {AsSaudiyahRaqmAlHuwiyahAlWataniyah} The validated identifier.
     * @throws {IdentifierError} naming the first rule broken; see {@link validate}.
     * @throws {TypeError} when `value` is not a string.
     */
    static parse(value) {
        const normalized = compactUnchecked(requireString(value, "AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse"));
        const error = validateCompact(normalized);
        if (error !== null) throw new IdentifierError(error);
        return new AsSaudiyahRaqmAlHuwiyahAlWataniyah(CONSTRUCT, normalized);
    }

    /**
     * Like {@link AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse}, but returns `undefined` instead of throwing for an invalid
     * value.
     *
     * @example
     * ```js
     * AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse("§000000008"); // undefined
     * ```
     *
     * @param {string} value - The identifier as typed or stored.
     * @returns {AsSaudiyahRaqmAlHuwiyahAlWataniyah | undefined} The validated identifier, or `undefined` when it is invalid.
     * @throws {TypeError} when `value` is not a string.
     */
    static tryParse(value) {
        const normalized = compactUnchecked(requireString(value, "AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse"));
        return validateCompact(normalized) === null ? new AsSaudiyahRaqmAlHuwiyahAlWataniyah(CONSTRUCT, normalized) : undefined;
    }

    /**
     * The identifier in its {@link compact} form.
     *
     * @returns {string}
     */
    get value() {
        return this.#value;
    }

    /**
     * True when both hold the same identifier (compared in {@link compact} form).
     *
     * @param {unknown} other - The identifier to compare with.
     * @returns {boolean}
     */
    equals(other) {
        return other instanceof AsSaudiyahRaqmAlHuwiyahAlWataniyah && this.#value === other.#value;
    }

    /**
     * The {@link compact} form, without separators.
     *
     * @returns {string}
     */
    toString() {
        return this.#value;
    }

    /**
     * The {@link compact} form, so `JSON.stringify` writes the identifier as a string.
     *
     * @returns {string}
     */
    toJSON() {
        return this.#value;
    }
}

// ---------------------------------------------------------------------------------------------
// The validator. It receives the compact form and applies the scheme's rules in order,
// returning the first rule broken, or null when every rule passes. It returns exactly what the
// Rust crate's validator returns for the same input.

/**
 * The scheme's rules, applied in order to the compact form: the first rule broken, or `null`
 * when every rule passes. Returns exactly what the Rust crate's `validate_compact` returns.
 *
 * @param {string} s
 * @returns {ErrorKind | null}
 */
function validateCompact(s) {
    // Both the national ID and the iqama are ten digits.
    const e = checkDigits(s, [10]);
    if (e) return e;
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (!s.startsWith("1") && !s.startsWith("2")) return "Structure";
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return luhnValid(s) ? null : "Checksum";
}

/**
 * Separators removed; see the exported `compact`.
 *
 * @param {string} value
 * @returns {string}
 */
function compactUnchecked(value) {
    return stripSeparators(value);
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no dependencies.

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * @param {string} value
 * @returns {string}
 */
function stripSeparators(value) {
    return value.replace(/[ .\-/]/g, "");
}

/**
 * True when `s` is non-empty and every character is an ASCII digit.
 *
 * @param {string} s
 * @returns {boolean}
 */
function isDigits(s) {
    return /^[0-9]+$/.test(s);
}

/**
 * Every character a digit (else `"Characters"`), and one of the allowed lengths (else
 * `"Length"`); `null` when both hold.
 *
 * @param {string} s
 * @param {readonly number[]} lengths
 * @returns {ErrorKind | null}
 */
function checkDigits(s, lengths) {
    if (!isDigits(s)) return "Characters";
    if (!lengths.includes(s.length)) return "Length";
    return null;
}

/**
 * True when `digits` (check digit last) passes the Luhn check (ISO/IEC 7812-1).
 *
 * @param {string} digits
 * @returns {boolean}
 */
function luhnValid(digits) {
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
