# as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-c

Validate the **National Identification Number** of **Saudi Arabia** — رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) — in C.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C twin of the Rust crate [`as-saudiyah-raqm-al-huwiyah-al-wataniyah`](https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/rust): same rules, same results.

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

Copy `include/as_saudiyah_raqm_al_huwiyah_al_wataniyah.h` and `src/as_saudiyah_raqm_al_huwiyah_al_wataniyah.c` into your project, or build the static library:

```sh
make            # build/libas_saudiyah_raqm_al_huwiyah_al_wataniyah.a
make test       # unit tests, worked examples, README examples, and a sanitizer run
```

or with CMake:

```sh
cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
```

The library needs a C11 compiler and nothing else: no allocation in the common case, no global state, no locale. Include it as `#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"`.

## Quick start

```c
#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"

/* A well-formed value passes. */
as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate("1000000008"); /* AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK */
as_saudiyah_raqm_al_huwiyah_al_wataniyah_is_valid("1000000008"); /* true */

/* A malformed value fails with the rule it broke. */
as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate("§000000008"); /* AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS */
```

## Tutorial

### 1. Validate what the user typed

```c
#include <assert.h>
#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"

void example_validate(void) {
    const char *typed = "1000000008";
    if (as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate(typed) == AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK) {
        /* Accept the value. */
    }
    assert(as_saudiyah_raqm_al_huwiyah_al_wataniyah_is_valid(typed));
}
```

### 2. Tell the user what is wrong

```c
#include <assert.h>
#include <string.h>
#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"

static const char *message(as_saudiyah_raqm_al_huwiyah_al_wataniyah_result result) {
    switch (result) {
    case AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK:
        return "";
    case AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS:
        return "This number contains characters that are not allowed.";
    case AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_LENGTH:
        return "This number has the wrong number of characters.";
    case AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHECKSUM:
        return "This number looks mistyped: its check digit does not match.";
    case AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_DATE:
        return "The date of birth in this number is not a real date.";
    case AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_STRUCTURE:
        return "This number does not follow the issuing rules.";
    }
    return "This number is not valid.";
}

void example_message(void) {
    assert(strcmp(message(as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate("§000000008")), "This number contains characters that are not allowed.") == 0);
}
```

### 3. Keep the validated value

```c
#include <assert.h>
#include <string.h>
#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"

void example_parse(void) {
    as_saudiyah_raqm_al_huwiyah_al_wataniyah_value id;
    if (as_saudiyah_raqm_al_huwiyah_al_wataniyah_parse("1000000008", &id) == AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK) {
        /* id.compact holds the compact form, ready to store. */
        assert(strcmp(id.compact, "1000000008") == 0);
    }
}
```

### 4. Normalize before storing

```c
#include <assert.h>
#include <string.h>
#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"

void example_compact(void) {
    char out[64];
    /* Returns the length the compact form needs, like snprintf. */
    size_t needed = as_saudiyah_raqm_al_huwiyah_al_wataniyah_compact("1000000008", out, sizeof out);
    assert(needed < sizeof out);
    assert(strcmp(out, "1000000008") == 0);
}
```

### 5. Check many values at once

```c
#include <assert.h>
#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"

void example_many(void) {
    const char *inputs[] = {"1000000008", "§000000008", ""};
    size_t accepted = 0;
    size_t problems = 0;
    for (size_t i = 0; i < sizeof inputs / sizeof inputs[0]; i++) {
        if (as_saudiyah_raqm_al_huwiyah_al_wataniyah_is_valid(inputs[i])) {
            accepted++;
        } else {
            problems++;
        }
    }
    assert(accepted == 1 && problems == 2);
}
```

### 6. Describe an invalid value

```c
#include <assert.h>
#include <string.h>
#include "as_saudiyah_raqm_al_huwiyah_al_wataniyah.h"

void example_describe(void) {
    as_saudiyah_raqm_al_huwiyah_al_wataniyah_result result = as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate("§000000008");
    assert(result == AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS);
    /* The description names the rule; it never contains any part of the input. */
    assert(strcmp(as_saudiyah_raqm_al_huwiyah_al_wataniyah_describe(result), "characters that cannot appear in this identifier") == 0);
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK` |
| `108765432` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_LENGTH` |
| `10876543x2` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS` |
| `0000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_STRUCTURE` |
| `2000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHECKSUM` |
| `§000000008` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS` |

## Format

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

## Validation rules

Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `10876543x2` |
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_LENGTH` | too few or too many characters once separators are removed | `108765432` |
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_STRUCTURE` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0000000008` |
| `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHECKSUM` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `2000000008` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `as_saudiyah_raqm_al_huwiyah_al_wataniyah_result as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate(const char *value)` | Check a value: `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK`, or the kind of the first rule it broke. |
| `bool as_saudiyah_raqm_al_huwiyah_al_wataniyah_is_valid(const char *value)` | Check a value when only yes or no matters. |
| `size_t as_saudiyah_raqm_al_huwiyah_al_wataniyah_compact(const char *value, char *out, size_t out_size)` | Write the normalized form that is validated and stored; returns the length it needs, like `snprintf`. |
| `as_saudiyah_raqm_al_huwiyah_al_wataniyah_validate_n`, `as_saudiyah_raqm_al_huwiyah_al_wataniyah_is_valid_n`, `as_saudiyah_raqm_al_huwiyah_al_wataniyah_compact_n` | The same, for a string given by pointer and length (which may hold NUL bytes). |
| `as_saudiyah_raqm_al_huwiyah_al_wataniyah_result as_saudiyah_raqm_al_huwiyah_al_wataniyah_parse(const char *value, as_saudiyah_raqm_al_huwiyah_al_wataniyah_value *out)` | Validate and keep the compact form in a `as_saudiyah_raqm_al_huwiyah_al_wataniyah_value`. |
| `const char *as_saudiyah_raqm_al_huwiyah_al_wataniyah_describe(as_saudiyah_raqm_al_huwiyah_al_wataniyah_result result)` | A short description of the rule, which never contains any part of the input. |
| `as_saudiyah_raqm_al_huwiyah_al_wataniyah_result` | `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_OK` (0), `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS`, `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_LENGTH`, `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHECKSUM`, `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_DATE`, `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_STRUCTURE`. |

Every function is total over NUL-terminated strings, of any length and any bytes, and never reads or writes out of bounds. A `NULL` value is rejected as `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_CHARACTERS` (and compacts to the empty string). Every public symbol starts with `as_saudiyah_raqm_al_huwiyah_al_wataniyah_` or `AS_SAUDIYAH_RAQM_AL_HUWIYAH_AL_WATANIYAH_`, so this library links together with the other libraries of its family. Full documentation is in the Doxygen comments of `include/as_saudiyah_raqm_al_huwiyah_al_wataniyah.h`.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Doxygen comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Built with `-std=c11 -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion`, and tested under AddressSanitizer and UndefinedBehaviorSanitizer; byte-level ASCII tests, as the Rust crate's.
- **No allocation in the common case.** The compact form is built in a 256-byte stack buffer; only a compact form longer than that (far beyond any identifier) is built on the heap, so even a very long string gets exactly the Rust crate's answer.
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
make test    # unit tests, worked examples, README examples, sanitizer run
make clean
```

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- [Specification](spec/index.md)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
