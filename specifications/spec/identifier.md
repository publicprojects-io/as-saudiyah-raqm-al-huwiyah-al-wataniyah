---
title: "Identifier: National Identification Number (Saudi Arabia)"
identifier: as-saudiyah-raqm-al-huwiyah-al-wataniyah
version: 0.1.0
status: accepted
---

# Identifier: National Identification Number (Saudi Arabia)

| | |
|---|---|
| Country | Saudi Arabia |
| Country (native) | المملكة العربية السعودية (Al-Mamlaka Al-ʿArabiyya As-Suʿūdiyya) |
| ISO 3166 code | `SA` |
| Identifier | National Identification Number |
| Native name | رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah) |
| Check digit | yes, verified by `validate` |
| Error kinds reported | `Characters`, `Length`, `Structure`, `Checksum` |

## Description

Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and the last digit is a check digit under the Luhn algorithm: counting from the right, every second digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of 10.

## Where it is found

Printed on the National ID Card for citizens and on the iqama residence permit for residents, and used for Absher, Tawakkalna and health-service sign-in.

## Validation is not verification

A value that passes `validate` is well formed. Only the issuing authority can say whether it was
issued, whether it is current, and to whom it belongs.

## References

- [National identity card](https://en.wikipedia.org/wiki/National_identity_card)
- Lily Design System `as-saudiyah-raqm-al-huwiyah-al-wataniyah-input` and `as-saudiyah-raqm-al-huwiyah-al-wataniyah-view` components, whose documented format
  and validator the family follows.
- The reference implementation, the Rust crate [`as-saudiyah-raqm-al-huwiyah-al-wataniyah`](https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/rust).
