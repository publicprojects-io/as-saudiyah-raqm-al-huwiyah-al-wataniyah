# Spec: National Identification Number (Saudi Arabia) — C

- **Package**: `as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-c`
- **Source**: [`src/as_saudiyah_raqm_al_huwiyah_al_wataniyah.c`](../src/as_saudiyah_raqm_al_huwiyah_al_wataniyah.c)
- **Status**: implemented
- **Twin**: the Rust crate `as-saudiyah-raqm-al-huwiyah-al-wataniyah`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah` components and validator; [National identity card](https://en.wikipedia.org/wiki/National_identity_card)

This file is the contract for the package and the source of truth. Where the code, the
Doxygen comments, the README or the tests disagree with it, this file wins: fix the other file, or
change this spec on purpose and bring the others, and the Rust twin, into line in the same change.

## Identifier

| | |
|---|---|
| Country | Saudi Arabia (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) |
| ISO 3166 code | `SA` |
| Identifier | National Identification Number |
| Native name | رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) |
| Check digit | yes |

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

Where a person finds it: Printed on the National ID Card for citizens and on the iqama residence permit for residents, and used for Absher, Tawakkalna and health-service sign-in.

## Format

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

## Normalization

### `size_t as_saudiyah_raqm_al_huwiyah_al_wataniyah_compact(const char *value, char *out, size_t out_size)`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; `NULL` compacts to the empty string; returns the full length and writes at most `out_size` bytes, NUL included.
- Idempotent: `compact(compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `1000000008` | `1000000008` |

## Contract

### `as_saudiyah_raqm_al_huwiyah_al_wataniyah_result as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate(const char *value)`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.
- The rules are tried in this order and the first broken is returned:

1. `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_LENGTH`: too few or too many characters once separators are removed.
3. `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_STRUCTURE`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
4. `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHECKSUM`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK`, `Err(Error::K)` ↔ `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_K`).

- `as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate` returns `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK` (zero) or exactly one of the five error kinds; `NULL` gives `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS`.
- `as_saudiyah_raqm_al_huwiyah_al_wataniyah_is_valid(x)` is true exactly when `as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate(x)` is `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK`.
- `as_saudiyah_raqm_al_huwiyah_al_wataniyah_compact(x, out, size)` returns the length of the compact form and, when `out` is not `NULL` and `size` is not zero, writes as much of it as fits followed by a NUL (as `snprintf` does); `out` may be `NULL` (then nothing is written).
- `as_saudiyah_raqm_al_huwiyah_al_wataniyah_parse(x, &v)` returns what `as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate(x)` returns; on `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK`, `v.compact` holds the compact form, otherwise the empty string.
- `as_saudiyah_raqm_al_huwiyah_al_wataniyah_describe(k)` returns the fixed description of `k`, the same text as the Rust crate's `Display`.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS` | `characters that cannot appear in this identifier` | yes |
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_LENGTH` | `the wrong number of characters` | yes |
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHECKSUM` | `the check digit or check letter does not match` | yes |
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_DATE` | `an embedded date that is not a real calendar date` | no |
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_STRUCTURE` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `1000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK` |
| `108765432` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_LENGTH` |
| `10876543x2` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS` |
| `0000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_STRUCTURE` |
| `2000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHECKSUM` |
| `§000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no string makes validation fail with anything other than an error kind, including empty
  strings, multi-byte characters at any position and strings of any length.
- No runtime dependencies, no code shared with other packages.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file, and the Rust twin's spec;
2. the code in `src/as_saudiyah_raqm_al_huwiyah_al_wataniyah.c`, and the Rust twin's;
3. the Doxygen comments and the README;
4. the tests, including the worked examples table above.

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` component documentation.
