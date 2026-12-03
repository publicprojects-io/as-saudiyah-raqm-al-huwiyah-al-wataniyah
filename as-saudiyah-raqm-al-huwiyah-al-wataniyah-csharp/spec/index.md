# Spec: National Identification Number (Saudi Arabia) — C#

- **Package**: `PublicProjects.AsSaudiyahRaqmAlHuwiyahAlWataniyah`
- **Source**: [`src/PublicProjects.AsSaudiyahRaqmAlHuwiyahAlWataniyah/AsSaudiyahRaqmAlHuwiyahAlWataniyah.cs`](../src/PublicProjects.AsSaudiyahRaqmAlHuwiyahAlWataniyah/AsSaudiyahRaqmAlHuwiyahAlWataniyah.cs)
- **Status**: implemented
- **Twin**: the Rust crate `as-saudiyah-raqm-al-huwiyah-al-wataniyah`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah` components and validator; [National identity card](https://en.wikipedia.org/wiki/National_identity_card)

This file is the contract for the package and the source of truth. Where the code, the
XML documentation, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `AsSaudiyahRaqmAlHuwiyahAlWataniyah.Compact(string value) : string`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `ArgumentNullException` only for null.
- Idempotent: `Compact(Compact(x)) == Compact(x)`.

| Input | `compact` |
|---|---|
| `1000000008` | `1000000008` |

## Contract

### `AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate(string value) : AsSaudiyahRaqmAlHuwiyahAlWataniyahError?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.
- The rules are tried in this order and the first broken is returned:

1. `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Length`: too few or too many characters once separators are removed.
3. `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Structure`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
4. `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Checksum`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.K`).

- `AsSaudiyahRaqmAlHuwiyahAlWataniyah.IsValid(x)` is true exactly when `Validate(x)` is null; it is false for null.
- `AsSaudiyahRaqmAlHuwiyahAlWataniyah.Parse(x)` throws `AsSaudiyahRaqmAlHuwiyahAlWataniyahException` with `Error == e` exactly when `Validate(x) == e`; otherwise it holds `Compact(x)`.
- `AsSaudiyahRaqmAlHuwiyahAlWataniyah.TryParse(x, out id)` returns false exactly when `Parse` would throw.
- `Value` and `ToString()` give the compact form; equality and hashing compare it.
- The constructor is private; `default` holds an empty string and was never validated.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters` | `characters that cannot appear in this identifier` | yes |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Length` | `the wrong number of characters` | yes |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Checksum` | `the check digit or check letter does not match` | yes |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Date` | `an embedded date that is not a real calendar date` | no |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Structure` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `1000000008` | `null` |
| `108765432` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Length` |
| `10876543x2` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters` |
| `0000000008` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Structure` |
| `2000000008` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Checksum` |
| `§000000008` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters` |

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
2. the code in `src/PublicProjects.AsSaudiyahRaqmAlHuwiyahAlWataniyah/AsSaudiyahRaqmAlHuwiyahAlWataniyah.cs`, and the Rust twin's;
3. the XML documentation and the README;
4. the tests, including the worked examples table above.

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` component documentation.
