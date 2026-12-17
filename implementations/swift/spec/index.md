# Spec: National Identification Number (Saudi Arabia) — Swift

- **Package**: `as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-swift`
- **Source**: [`Sources/PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah/AsSaudiyahRaqmAlHuwiyahAlWataniyah.swift`](../Sources/PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah/AsSaudiyahRaqmAlHuwiyahAlWataniyah.swift)
- **Status**: implemented
- **Twin**: the Rust crate `as-saudiyah-raqm-al-huwiyah-al-wataniyah`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah` components and validator; [National identity card](https://en.wikipedia.org/wiki/National_identity_card)

This file is the contract for the package and the source of truth. Where the code, the
Swift doc comments, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(_ value: String) -> String`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; never traps.
- Idempotent: `compact(compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `1000000008` | `1000000008` |

## Contract

### `AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(_ value: String) -> ErrorKind?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.
- The rules are tried in this order and the first broken is returned:

1. `.characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `.length`: too few or too many characters once separators are removed.
3. `.structure`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
4. `.checksum`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `nil` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `nil`, `Err(Error::K)` ↔ `ErrorKind.k`, whose `rawValue` is `"K"`).

- `validate` returns either `nil` or an `ErrorKind`.
- `isValid(x)` is true exactly when `validate(x)` is `nil`.
- `parse(x)` throws `e` exactly when `validate(x)` returns `e`; otherwise it returns a `AsSaudiyahRaqmAlHuwiyahAlWataniyah` holding `compact(x)`. `AsSaudiyahRaqmAlHuwiyahAlWataniyah(x)` is `nil` exactly when `parse(x)` throws.
- `AsSaudiyahRaqmAlHuwiyahAlWataniyah.value` and `description` give the compact form; encoding writes it as a single string and decoding validates as `parse` does; two values are equal when the UTF-8 bytes of their compact forms are equal, and order by those bytes.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `.characters` | `characters that cannot appear in this identifier` | yes |
| `.length` | `the wrong number of characters` | yes |
| `.checksum` | `the check digit or check letter does not match` | yes |
| `.date` | `an embedded date that is not a real calendar date` | no |
| `.structure` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `1000000008` | `nil` |
| `108765432` | `.length` |
| `10876543x2` | `.characters` |
| `0000000008` | `.structure` |
| `2000000008` | `.checksum` |
| `§000000008` | `.characters` |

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
2. the code in `Sources/PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah/AsSaudiyahRaqmAlHuwiyahAlWataniyah.swift`, and the Rust twin's;
3. the Swift doc comments and the README;
4. the tests, including the worked examples table above.

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` component documentation.
