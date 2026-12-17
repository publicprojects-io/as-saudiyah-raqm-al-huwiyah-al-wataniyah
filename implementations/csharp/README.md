# PublicProjects.AsSaudiyahRaqmAlHuwiyahAlWataniyah

Validate the **National Identification Number** of **Saudi Arabia** — رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) — in C#.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C# twin of the Rust crate [`as-saudiyah-raqm-al-huwiyah-al-wataniyah`](https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/rust): same rules, same results.

## Introduction

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

**Where to find it:** Printed on the National ID Card for citizens and on the iqama residence permit for residents, and used for Absher, Tawakkalna and health-service sign-in.

| | |
|---|---|
| Country | Saudi Arabia (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)), ISO 3166 code `SA` |
| Identifier | National Identification Number |
| Native name | رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) |
| Check digit | yes, verified by this package |

People mistype identifiers. A check digit, where the scheme has one, catches most single-digit
mistakes and swapped neighbours; format and date rules catch much of the rest. Validating at
the point of entry turns a silent data-quality problem into an immediate, specific message.

Validation is not verification. A valid value is well formed; only the issuing authority can say
whether it was issued, and to whom.

## Installation

```sh
dotnet add package PublicProjects.AsSaudiyahRaqmAlHuwiyahAlWataniyah
```

The package targets .NET 8 or later. Everything is in the `PublicProjects` namespace, under names unique to this identifier, so it can be used alongside the other identifier packages of this family.

## Quick start

```csharp
using PublicProjects;

// A well-formed value passes.
AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate("1000000008"); // null
AsSaudiyahRaqmAlHuwiyahAlWataniyah.IsValid("1000000008"); // true

// A malformed value fails with the rule it broke.
AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate("\u00a7000000008"); // AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters
```

## Tutorial

### 1. Validate what the user typed

```csharp
using PublicProjects;
using Xunit;

var typed = "1000000008";
if (AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate(typed) is null)
{
    // Accept the value.
}
Assert.True(AsSaudiyahRaqmAlHuwiyahAlWataniyah.IsValid(typed));
```

### 2. Tell the user what is wrong

```csharp
using PublicProjects;
using Xunit;

static string Message(AsSaudiyahRaqmAlHuwiyahAlWataniyahError error) => error switch
{
        AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters => "This number contains characters that are not allowed.",
        AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Length => "This number has the wrong number of characters.",
        AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Checksum => "This number looks mistyped: its check digit does not match.",
        AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Date => "The date of birth in this number is not a real date.",
        AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Structure => "This number does not follow the issuing rules.",
    _ => "This number is not valid.",
};

var error = AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate("\u00a7000000008");
Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
```

### 3. Keep the validated value

```csharp
using PublicProjects;
using Xunit;

static string Record(AsSaudiyahRaqmAlHuwiyahAlWataniyah id) => $"stored {id.Value.Length} characters";

var id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.Parse("1000000008");
Assert.Equal("1000000008", id.Value);
Assert.Equal("stored 10 characters", Record(id));
```

### 4. Normalize before storing

```csharp
using PublicProjects;
using Xunit;

Assert.Equal("1000000008", AsSaudiyahRaqmAlHuwiyahAlWataniyah.Compact("1000000008"));
```

### 5. Check many values at once

```csharp
using PublicProjects;
using Xunit;

string[] inputs = ["1000000008", "\u00a7000000008", ""];
var accepted = inputs.Where(AsSaudiyahRaqmAlHuwiyahAlWataniyah.IsValid).ToArray();
Assert.Equal(new[] { "1000000008" }, accepted);

var problems = inputs.Select(AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate).Where(error => error is not null).ToArray();
Assert.Equal(2, problems.Length);
```

### 6. Catch an invalid value

```csharp
using PublicProjects;
using Xunit;

var thrown = Assert.Throws<AsSaudiyahRaqmAlHuwiyahAlWataniyahException>(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.Parse("\u00a7000000008"));
Assert.Equal(AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters, thrown.Error);
Assert.False(AsSaudiyahRaqmAlHuwiyahAlWataniyah.TryParse("\u00a7000000008", out _));
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1000000008` | `null` |
| `108765432` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Length` |
| `10876543x2` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters` |
| `0000000008` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Structure` |
| `2000000008` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Checksum` |
| `§000000008` | `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters` |

## Format

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

## Validation rules

Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `10876543x2` |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Length` | too few or too many characters once separators are removed | `108765432` |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0000000008` |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `2000000008` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate(string) : AsSaudiyahRaqmAlHuwiyahAlWataniyahError?` | Check a value; on failure, name the rule it broke. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.IsValid(string?) : bool` | Check a value when only yes or no matters. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.Compact(string) : string` | The normalized form that is validated and stored. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah` | A validated value: `Parse` (throws), `TryParse`, `Value`, `ToString`, equality; implements `IParsable`. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahError` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.Describe(AsSaudiyahRaqmAlHuwiyahAlWataniyahError) : string` | A fixed description of each error kind. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyahException` | Thrown by `Parse`; `Error` names the rule. Extends `FormatException`. |

A null string is a programming error, not invalid data: `Validate`, `Compact` and `Parse` throw `ArgumentNullException`, while `IsValid` and `TryParse` return false. Full documentation is in the XML documentation comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the XML documentation and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Nullable reference types, warnings as errors, and the recommended .NET analyzers; trimming- and AOT-compatible.
- **Same as Rust.** Results match the Rust crate `as-saudiyah-raqm-al-huwiyah-al-wataniyah` for every input.

## Privacy and security

A national identifier is personal data, and in many countries a sensitive one. Validate it where
it is entered; store it only where it is needed; keep it out of logs, URLs, analytics and error
messages. This package never logs, stores or transmits anything, and its errors carry no part
of the input.

## Limitations

- A valid value is well formed, not necessarily issued, current or belonging to the person who
  presents it. Only the issuing authority can confirm that.
- Only published rules are applied. The check digit is verified.
- Rules follow the scheme as documented in the references below; issuing practice can change.

## Development

```sh
dotnet test     # unit tests, worked examples and the README examples
dotnet pack -c Release
```

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- [Specification](spec/index.md)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
