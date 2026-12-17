# as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-ruby

Validate the **National Identification Number** of **Saudi Arabia** — رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) — in Ruby.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Ruby twin of the Rust crate [`as-saudiyah-raqm-al-huwiyah-al-wataniyah`](https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/rust): same rules, same results.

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
gem install publicprojects-as-saudiyah-raqm-al-huwiyah-al-wataniyah
```

Or in a Gemfile:

```ruby
gem "publicprojects-as-saudiyah-raqm-al-huwiyah-al-wataniyah"
```

The gem needs Ruby 3.0 or later and has no dependencies. Load it with `require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"`; everything lives in the module `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah`, so gems of this family can be loaded together.

## Quick start

```ruby
require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"

# A well-formed value passes.
PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("1000000008") # => nil
PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.valid?("1000000008") # => true

# A malformed value fails with the rule it broke.
PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("§000000008") # => :characters
```

## Tutorial

### 1. Validate what the user typed

```ruby
require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"

typed = "1000000008"
PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(typed) # => nil
PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.valid?(typed) # => true
```

### 2. Tell the user what is wrong

```ruby
require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"

messages = {
  characters: "This number contains characters that are not allowed.",
  length: "This number has the wrong number of characters.",
  checksum: "This number looks mistyped: its check digit does not match.",
  date: "The date of birth in this number is not a real date.",
  structure: "This number does not follow the issuing rules."
}

error = PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("§000000008")
error # => :characters
messages.fetch(error) # => "This number contains characters that are not allowed."
```

### 3. Keep the validated value

```ruby
require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"

number = PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::Identifier.parse("1000000008")
number.value # => "1000000008"
number.to_s # => "1000000008"
"stored #{number.value.length} characters" # => "stored 10 characters"
```

### 4. Normalize before storing

```ruby
require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"

PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact("1000000008") # => "1000000008"
```

### 5. Check many values at once

```ruby
require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"

inputs = ["1000000008", "§000000008", ""]
inputs.select { |value| PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.valid?(value) } # => ["1000000008"]
inputs.count { |value| PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(value) } # => 2
```

### 6. Catch an invalid value

```ruby
require "publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah"

error =
  begin
    PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::Identifier.parse("§000000008")
  rescue PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::Error => e
    e
  end
error.kind # => :characters
error.message # => "characters that cannot appear in this identifier"
PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.describe(:characters) # => "characters that cannot appear in this identifier"

PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::Identifier.try_parse("§000000008") # => nil
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1000000008` | `nil` |
| `108765432` | `:length` |
| `10876543x2` | `:characters` |
| `0000000008` | `:structure` |
| `2000000008` | `:checksum` |
| `§000000008` | `:characters` |

## Format

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

## Validation rules

Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `:characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `10876543x2` |
| `:length` | too few or too many characters once separators are removed | `108765432` |
| `:structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0000000008` |
| `:checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `2000000008` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(value) -> Symbol or nil` | Check a value; on failure, name the rule it broke. |
| `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.valid?(value) -> true or false` | Check a value when only yes or no matters. |
| `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(value) -> String` | The normalized form that is validated and stored. |
| `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah.describe(kind) -> String` | A fixed description of an error kind. |
| `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::Identifier` | A validated, frozen value: `.parse(value)` or `.new(value)` (raise `Error`), `.try_parse(value)` (returns `nil`), `#value`, `#to_s`; `==`, `eql?`, `hash` and `<=>` use the compact form. |
| `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::Error` | Raised by `parse`; `#kind` names the rule (`:characters`, `:length`, `:checksum`, `:date`, `:structure`). Subclass of `ArgumentError`. |
| `PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::KINDS` | The five error kinds, in order. |

A value that is not a `String` is a programming error, not invalid data: every function raises `TypeError` for it. Input is read as UTF-8: a string in another encoding is converted, and invalid bytes never raise (they are reported as `:characters` like any other character outside the scheme). Full documentation is in the YARD comments (`yard doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the YARD documentation comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Warning-free under `ruby -w`; frozen string literals; ASCII-only character tests (explicit ranges such as `[0-9]`, never `[[:digit:]]`, which accepts other scripts), as the Rust crate's byte tests.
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
rake test               # unit tests, worked examples and the README examples
ruby -wc lib/**/*.rb     # syntax and warnings
gem build *.gemspec
```

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- [Specification](spec/index.md)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
