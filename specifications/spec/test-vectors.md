---
title: "Test vectors: National Identification Number (Saudi Arabia)"
identifier: as-saudiyah-raqm-al-huwiyah-al-wataniyah
version: 0.1.0
status: accepted
---

# Test vectors: National Identification Number (Saudi Arabia)

Every row is a test that an implementation MUST pass ([REQ-30](requirements.md#req-30),
[REQ-31](requirements.md#req-31)). The same vectors are in
[test-vectors.json](../test-vectors.json). Each comes from the reference implementation's
documentation and tests and is checked against it. Inputs are shown in backticks;
"(empty string)" is the empty string, and `\|` stands for a vertical bar.

## Worked examples

`Expected` is `Ok` (valid) or the error kind `validate(input)` reports. `Compact form` is
`compact(input)`.

| ID | Input | Expected | Compact form |
|---|---|---|---|
| <a id="tv-1"></a>TV-1 | `1000000008` | `Ok` | `1000000008` |
| <a id="tv-2"></a>TV-2 | `108765432` | `Length` | `108765432` |
| <a id="tv-3"></a>TV-3 | `10876543x2` | `Characters` | `10876543x2` |
| <a id="tv-4"></a>TV-4 | `0000000008` | `Structure` | `0000000008` |
| <a id="tv-5"></a>TV-5 | `2000000008` | `Checksum` | `2000000008` |
| <a id="tv-6"></a>TV-6 | `§000000008` | `Characters` | `§000000008` |

## Compact examples

| ID | Input | `compact(input)` |
|---|---|---|
| <a id="cv-1"></a>CV-1 | `1000000008` | `1000000008` |
