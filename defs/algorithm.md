## Steps

The input `s` is the compact form of the value (see [Normalization](format.md#normalization)).

1. **Characters and length.** `check_digits(s, [10])`: every character of `s` must be an ASCII
   digit (an empty `s` fails too), else report `Characters`; `len(s)` must be 10, else report
   `Length`.
2. **Holder type.** The first digit `s[0]` must be `1` (a Saudi citizen) or `2` (a resident, the
   iqama number), else report `Structure`.
3. **Luhn check.** `luhn_valid(s)` over all ten digits must hold, else report `Checksum`.
4. Accept.

## Pseudocode

```text
function validate_compact(s):
    check_digits(s, [10])                      # Characters, Length
    if s[0] != '1' and s[0] != '2':
        report Structure                       # Structure
    if not luhn_valid(s):
        report Checksum                        # Checksum
    accept
```

## Notes

- Non-ASCII input: a non-ASCII character is never a digit, so it fails step 1 and is always
  reported as `Characters`.
- Worked example: `1000000008`: Luhn over 1 0 0 0 0 0 0 0 0 8 (doubling every second digit from
  the right, the leading 1 doubled to 2) gives 2 + 8 = 10, a multiple of 10, so it is accepted.
