# ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
def _validate_compact(s: str) -> ErrorKind | None:
    # Both the national ID and the iqama are ten digits.
    shape = _check_digits(s, 10)
    if shape is not None:
        return shape
    # The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    # leading digits are not issued, so they are Structure.
    if not s.startswith(("1", "2")):
        return ErrorKind.STRUCTURE
    # The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return None if _luhn_valid(s) else ErrorKind.CHECKSUM
# TESTS
def test_covers_worked_cases() -> None:
    expect("0000000008", ErrorKind.STRUCTURE)
    expect("2000000008", ErrorKind.CHECKSUM)
