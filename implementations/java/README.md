# as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-java

Validate the **National Identification Number** of **Saudi Arabia** — رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) — in Java.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Java twin of the Rust crate [`as-saudiyah-raqm-al-huwiyah-al-wataniyah`](https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/rust): same rules, same results.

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

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-java</artifactId>
  <version>0.1.0</version>
</dependency>
```

Gradle:

```kotlin
implementation("io.publicprojects:as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-java:0.1.0")
```

The package needs Java 17 or later. Its Java package is `io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah` (the JPMS module has the same name), so it can be used alongside the other identifier packages of this family.

## Quick start

```java
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah;

// A well-formed value passes.
AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("1000000008"); // Optional.empty
AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid("1000000008"); // true

// A malformed value fails with the rule it broke.
AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("\u00a7000000008"); // Optional[CHARACTERS]
```

## Tutorial

### 1. Validate what the user typed

```java
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

String typed = "1000000008";
if (AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(typed).isEmpty()) {
    // Accept the value.
}
assertTrue(AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid(typed));
```

### 2. Tell the user what is wrong

```java
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
        case CHARACTERS -> "This number contains characters that are not allowed.";
        case LENGTH -> "This number has the wrong number of characters.";
        case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
        case DATE -> "The date of birth in this number is not a real date.";
        case STRUCTURE -> "This number does not follow the issuing rules.";
};

Optional<ErrorKind> error = AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("\u00a7000000008");
assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
```

### 3. Keep the validated value

```java
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

AsSaudiyahRaqmAlHuwiyahAlWataniyah id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008");
assertEquals("1000000008", id.value());
assertEquals("stored 10 characters", "stored " + id.value().length() + " characters");
```

### 4. Normalize before storing

```java
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

assertEquals("1000000008", AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact("1000000008"));
```

### 5. Check many values at once

```java
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

List<String> inputs = List.of("1000000008", "\u00a7000000008", "");
List<String> accepted = inputs.stream().filter(AsSaudiyahRaqmAlHuwiyahAlWataniyah::isValid).toList();
assertEquals(List.of("1000000008"), accepted);

long problems = inputs.stream().map(AsSaudiyahRaqmAlHuwiyahAlWataniyah::validate).filter(Optional::isPresent).count();
assertEquals(2, problems);
```

### 6. Catch an invalid value

```java
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind;
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

IdentifierException thrown = assertThrows(IdentifierException.class, () -> AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("\u00a7000000008"));
assertEquals(ErrorKind.CHARACTERS, thrown.kind());
assertTrue(AsSaudiyahRaqmAlHuwiyahAlWataniyah.tryParse("\u00a7000000008").isEmpty());
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1000000008` | `Optional.empty()` |
| `108765432` | `Optional.of(ErrorKind.LENGTH)` |
| `10876543x2` | `Optional.of(ErrorKind.CHARACTERS)` |
| `0000000008` | `Optional.of(ErrorKind.STRUCTURE)` |
| `2000000008` | `Optional.of(ErrorKind.CHECKSUM)` |
| `§000000008` | `Optional.of(ErrorKind.CHARACTERS)` |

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
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(String) : Optional<ErrorKind>` | Check a value; on failure, name the rule it broke. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid(String) : boolean` | Check a value when only yes or no matters. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(String) : String` | The normalized form that is validated and stored. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah` | A validated value: `parse` (throws), `tryParse` (returns `Optional`), `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `IllegalArgumentException`. |

A null string is a programming error, not invalid data: every method throws `NullPointerException` for it. Full documentation is in the Javadoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Javadoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with `-Xlint:all -Werror`; the class is final and immutable.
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
mvn verify        # compile with all lint warnings as errors, then run the tests
mvn javadoc:javadoc
```

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- [Specification](spec/index.md)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
