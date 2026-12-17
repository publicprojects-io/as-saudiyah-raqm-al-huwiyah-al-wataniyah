// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
// EXAMPLE: "1000000008"
/// Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.
fn validate_compact(s: &str) -> Result<(), E> {
    // Both the national ID and the iqama are ten digits.
    check_digits(s, &[10])?;
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if !s.starts_with('1') && !s.starts_with('2') {
        return Err(E::Structure);
    }
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    if luhn_valid(s) { Ok(()) } else { Err(E::Checksum) }
}
// TESTS
#[test]
fn covers_worked_cases() {
    assert_eq!(validate("0000000008"), Err(E::Structure));
    assert_eq!(validate("2000000008"), Err(E::Checksum));
}
