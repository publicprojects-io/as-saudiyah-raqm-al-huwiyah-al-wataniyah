# as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-go

Validate the **National Identification Number** of **Saudi Arabia** — رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) — in Go.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Go twin of the Rust crate [`as-saudiyah-raqm-al-huwiyah-al-wataniyah`](https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/rust): same rules, same results.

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
go get github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go
```

The module needs Go 1.22 or later. Import it as `as_saudiyah_raqm_al_huwiyah_al_wataniyah "github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go"`.

## Quick start

```go
// A well-formed value passes.
as_saudiyah_raqm_al_huwiyah_al_wataniyah.Validate("1000000008") // nil
as_saudiyah_raqm_al_huwiyah_al_wataniyah.IsValid("1000000008") // true

// A malformed value fails with the rule it broke.
errors.Is(as_saudiyah_raqm_al_huwiyah_al_wataniyah.Validate("§000000008"), as_saudiyah_raqm_al_huwiyah_al_wataniyah.Characters) // true
```

## Tutorial

### 1. Validate what the user typed

```go
package main

import (
	"fmt"

	as_saudiyah_raqm_al_huwiyah_al_wataniyah "github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go"
)

func main() {
	typed := "1000000008"
	if err := as_saudiyah_raqm_al_huwiyah_al_wataniyah.Validate(typed); err == nil {
		// Accept the value.
		fmt.Println("accepted")
	}
	// Output:
	// accepted
}
```

### 2. Tell the user what is wrong

```go
package main

import (
	"errors"
	"fmt"

	as_saudiyah_raqm_al_huwiyah_al_wataniyah "github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go"
)

func main() {
	message := func(err error) string {
		switch {
		case errors.Is(err, as_saudiyah_raqm_al_huwiyah_al_wataniyah.Characters):
			return "This number contains characters that are not allowed."
		case errors.Is(err, as_saudiyah_raqm_al_huwiyah_al_wataniyah.Length):
			return "This number has the wrong number of characters."
		case errors.Is(err, as_saudiyah_raqm_al_huwiyah_al_wataniyah.Checksum):
			return "This number looks mistyped: its check digit does not match."
		case errors.Is(err, as_saudiyah_raqm_al_huwiyah_al_wataniyah.Date):
			return "The date of birth in this number is not a real date."
		case errors.Is(err, as_saudiyah_raqm_al_huwiyah_al_wataniyah.Structure):
			return "This number does not follow the issuing rules."
		}
		return "This number is not valid."
	}

	fmt.Println(message(as_saudiyah_raqm_al_huwiyah_al_wataniyah.Validate("§000000008")))
	// Output:
	// This number contains characters that are not allowed.
}
```

### 3. Keep the validated value

```go
package main

import (
	"fmt"

	as_saudiyah_raqm_al_huwiyah_al_wataniyah "github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go"
)

func main() {
	id, err := as_saudiyah_raqm_al_huwiyah_al_wataniyah.Parse("1000000008")
	if err != nil {
		panic(err)
	}
	fmt.Println(id)
	fmt.Printf("stored %d characters\n", len(id.String()))
	// Output:
	// 1000000008
	// stored 10 characters
}
```

### 4. Normalize before storing

```go
package main

import (
	"fmt"

	as_saudiyah_raqm_al_huwiyah_al_wataniyah "github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go"
)

func main() {
	fmt.Println(as_saudiyah_raqm_al_huwiyah_al_wataniyah.Compact("1000000008"))
	// Output:
	// 1000000008
}
```

### 5. Check many values at once

```go
package main

import (
	"fmt"

	as_saudiyah_raqm_al_huwiyah_al_wataniyah "github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go"
)

func main() {
	inputs := []string{"1000000008", "§000000008", ""}
	var accepted []string
	problems := 0
	for _, value := range inputs {
		if as_saudiyah_raqm_al_huwiyah_al_wataniyah.IsValid(value) {
			accepted = append(accepted, value)
		} else {
			problems++
		}
	}
	fmt.Println(len(accepted), problems)
	// Output:
	// 1 2
}
```

### 6. Catch an invalid value

```go
package main

import (
	"errors"
	"fmt"

	as_saudiyah_raqm_al_huwiyah_al_wataniyah "github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/implementations/go"
)

func main() {
	_, err := as_saudiyah_raqm_al_huwiyah_al_wataniyah.Parse("§000000008")
	var kind as_saudiyah_raqm_al_huwiyah_al_wataniyah.ErrorKind
	fmt.Println(errors.As(err, &kind), kind == as_saudiyah_raqm_al_huwiyah_al_wataniyah.Characters)
	fmt.Println(err)
	// Output:
	// true true
	// characters that cannot appear in this identifier
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1000000008` | `nil` |
| `108765432` | `as_saudiyah_raqm_al_huwiyah_al_wataniyah.Length` |
| `10876543x2` | `as_saudiyah_raqm_al_huwiyah_al_wataniyah.Characters` |
| `0000000008` | `as_saudiyah_raqm_al_huwiyah_al_wataniyah.Structure` |
| `2000000008` | `as_saudiyah_raqm_al_huwiyah_al_wataniyah.Checksum` |
| `§000000008` | `as_saudiyah_raqm_al_huwiyah_al_wataniyah.Characters` |

## Format

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

## Validation rules

Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `10876543x2` |
| `Length` | too few or too many characters once separators are removed | `108765432` |
| `Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0000000008` |
| `Checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `2000000008` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `Validate(value string) error` | Check a value; on failure, return the `ErrorKind` of the rule it broke. |
| `IsValid(value string) bool` | Check a value when only yes or no matters. |
| `Compact(value string) string` | The normalized form that is validated and stored. |
| `AsSaudiyahRaqmAlHuwiyahAlWataniyah` | A validated value: `Parse` (returns an error), `String`, `MarshalText`, `UnmarshalText`; comparable with `==`. |
| `ErrorKind` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`; implements `error`, so `errors.Is` and `errors.As` work. |

Every exported function is total over strings: none panics. Full documentation is in the Go doc comments (`go doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Go doc comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `go vet` clean; byte-level ASCII tests, as the Rust crate's.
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
go test ./...   # unit tests, worked examples and the README examples
go vet ./...
```

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- [Specification](spec/index.md)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
