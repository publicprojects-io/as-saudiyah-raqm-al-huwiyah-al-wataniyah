// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
inline std::optional<error_kind> validate_compact(std::string_view s) {
    // Both the national ID and the iqama are ten digits.
    if (auto e = check_digits(s, {10})) {
        return e;
    }
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (s[0] != '1' && s[0] != '2') {
        return error_kind::structure;
    }
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    if (luhn_valid(s)) {
        return std::nullopt;
    }
    return error_kind::checksum;
}
// TESTS
void test_covers_worked_cases() {
    expect("0000000008", error_kind::structure);
    expect("2000000008", error_kind::checksum);
}
