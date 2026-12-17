# as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-kotlin

Validate the **National Identification Number** of **Saudi Arabia** — رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) — in Kotlin.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Kotlin twin of the Rust crate [`as-saudiyah-raqm-al-huwiyah-al-wataniyah`](https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/rust): same rules, same results.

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

Gradle (Kotlin DSL):

```kotlin
implementation("io.publicprojects:as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-kotlin:0.1.0")
```

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-kotlin</artifactId>
  <version>0.1.0</version>
</dependency>
```

The package targets the JVM, Java 17 or later, and its only runtime dependency is the Kotlin standard library. Its Kotlin package is `io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah`, so it can be used alongside the other identifier packages of this family. It is usable from Java too: the companion functions are `@JvmStatic`.

## Quick start

```kotlin
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah

// A well-formed value passes.
AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("1000000008") // null
AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid("1000000008") // true

// A malformed value fails with the rule it broke.
AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("\u00a7000000008") // ErrorKind.CHARACTERS
```

## Tutorial

### 1. Validate what the user typed

```kotlin
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException
import kotlin.test.*

val typed = "1000000008"
if (AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(typed) == null) {
    // Accept the value.
}
assertTrue(AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid(typed))
```

### 2. Tell the user what is wrong

```kotlin
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException
import kotlin.test.*

fun message(error: ErrorKind): String = when (error) {
    ErrorKind.CHARACTERS -> "This number contains characters that are not allowed."
    ErrorKind.LENGTH -> "This number has the wrong number of characters."
    ErrorKind.CHECKSUM -> "This number looks mistyped: its check digit does not match."
    ErrorKind.DATE -> "The date of birth in this number is not a real date."
    ErrorKind.STRUCTURE -> "This number does not follow the issuing rules."
}

val error = AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("\u00a7000000008")
assertEquals("This number contains characters that are not allowed.", error?.let { message(it) })
```

### 3. Keep the validated value

```kotlin
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException
import kotlin.test.*

val id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008")
assertEquals("1000000008", id.value)
assertEquals("stored 10 characters", "stored ${id.value.length} characters")
```

### 4. Normalize before storing

```kotlin
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException
import kotlin.test.*

assertEquals("1000000008", AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact("1000000008"))
```

### 5. Check many values at once

```kotlin
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException
import kotlin.test.*

val inputs = listOf("1000000008", "\u00a7000000008", "")
val accepted = inputs.filter { AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid(it) }
assertEquals(listOf("1000000008"), accepted)

val problems = inputs.mapNotNull { AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(it) }
assertEquals(2, problems.size)
```

### 6. Catch an invalid value

```kotlin
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException
import kotlin.test.*

val thrown = assertFailsWith<IdentifierException> { AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("\u00a7000000008") }
assertEquals(ErrorKind.CHARACTERS, thrown.kind)
assertNull(AsSaudiyahRaqmAlHuwiyahAlWataniyah.parseOrNull("\u00a7000000008"))
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1000000008` | `null` |
| `108765432` | `ErrorKind.LENGTH` |
| `10876543x2` | `ErrorKind.CHARACTERS` |
| `0000000008` | `ErrorKind.STRUCTURE` |
| `2000000008` | `ErrorKind.CHECKSUM` |
| `§000000008` | `ErrorKind.CHARACTERS` |

## Format

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

## Validation rules

Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind.CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `10876543x2` |
| `ErrorKind.LENGTH` | too few or too many characters once separators are removed | `108765432` |
| `ErrorKind.STRUCTURE` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0000000008` |
| `ErrorKind.CHECKSUM` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `2000000008` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(value: String): ErrorKind?` | Check a value; on failure, name the rule it broke (`null` means valid). |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid(value: String): Boolean` | Check a value when only yes or no matters. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(value: String): String` | The normalized form that is validated and stored. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah` | A validated value: `parse` (throws), `parseOrNull`, `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind` names the rule. Extends `IllegalArgumentException`. |

Parameters are non-null `String`s; a Java caller passing null gets a `NullPointerException`, a programming error rather than invalid data. Full documentation is in the KDoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the KDoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with all warnings as errors; `AsSaudiyahRaqmAlHuwiyahAlWataniyah` is a final, immutable class (a plain class rather than a value class, so that Java callers see ordinary, unmangled method names).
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
mvn verify        # compile with all warnings (and -Wextra checks) as errors, then run the tests
```

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- [Specification](spec/index.md)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
