// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
static E validate_compact(const char *s, size_t n) {
    // Both the national ID and the iqama are ten digits.
    E r = check_digits(s, n, (const size_t[]){10}, 1);
    if (r != E_OK) {
        return r;
    }
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (s[0] != '1' && s[0] != '2') {
        return E_STRUCTURE;
    }
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return luhn_valid(s, n) ? E_OK : E_CHECKSUM;
}
// TESTS
static void test_covers_worked_cases(void) {
    expect("0000000008", E_STRUCTURE);
    expect("2000000008", E_CHECKSUM);
}
