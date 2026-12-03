# National Identification Number (Saudi Arabia)

Validate the **National Identification Number** of **Saudi Arabia** — رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)) across
15 programming languages, backed by a single language-neutral specification.

## At a glance

| | |
|---|---|
| Country | Saudi Arabia (المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya)), ISO 3166 code `SA` |
| Identifier | National Identification Number |
| Native name | رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) |
| Example | `1000000008` (compact form `1000000008`) |
| Check digit | yes, verified by every package |
| Error kinds reported | `Characters`, `Length`, `Structure`, `Checksum` |

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

**Where to find it:** Printed on the National ID Card for citizens and on the iqama residence permit for residents, and used for Absher, Tawakkalna and health-service sign-in.

## Format and validation rules

**Format:** Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

**Rules:** Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.

Validation is not verification: a valid value is well formed, not proof that the identifier was
issued or belongs to a particular person.

## Specification

- [Language-neutral specification](../specifications/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-specifications/spec/index.md)
- [Algorithm (pseudocode)](../specifications/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-specifications/spec/algorithm.md)
- [Test vectors (JSON)](../specifications/as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-specifications/test-vectors.json)
- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)

## Implementations

Every package is standalone, has zero runtime dependencies, and agrees with the Rust reference
crate on every input:

| Language | Package | Documentation | Package spec |
|---|---|---|---|
| C | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-c`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-c/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-c/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-c/spec/index.md) |
| C++ | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-cpp`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-cpp/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-cpp/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-cpp/spec/index.md) |
| C# | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-csharp`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-csharp/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-csharp/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-csharp/spec/index.md) |
| Elixir | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-elixir`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-elixir/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-elixir/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-elixir/spec/index.md) |
| Go | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-go`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-go/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-go/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-go/spec/index.md) |
| Java | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-java`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-java/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-java/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-java/spec/index.md) |
| JavaScript | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-javascript`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-javascript/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-javascript/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-javascript/spec/index.md) |
| Kotlin | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-kotlin`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-kotlin/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-kotlin/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-kotlin/spec/index.md) |
| PHP | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-php`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-php/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-php/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-php/spec/index.md) |
| Python | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-python`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-python/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-python/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-python/spec/index.md) |
| Ruby | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-ruby`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-ruby/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-ruby/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-ruby/spec/index.md) |
| Rust | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-rust`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-rust/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-rust/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-rust/spec/index.md) |
| Swift | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-swift`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-swift/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-swift/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-swift/spec/index.md) |
| TypeScript | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-typescript`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-typescript/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-typescript/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-typescript/spec/index.md) |
| Zig | [`as-saudiyah-raqm-al-huwiyah-al-wataniyah-zig`](as-saudiyah-raqm-al-huwiyah-al-wataniyah-zig/) | [README](as-saudiyah-raqm-al-huwiyah-al-wataniyah-zig/README.md) | [spec](as-saudiyah-raqm-al-huwiyah-al-wataniyah-zig/spec/index.md) |

## Privacy and security

A national identifier is personal data. Validate it at the point of entry, store it only where
needed, and keep it out of logs, URLs, analytics, and error messages. None of these packages log,
store, or transmit input, and their errors carry no part of the rejected value.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](../LICENSE.md).
