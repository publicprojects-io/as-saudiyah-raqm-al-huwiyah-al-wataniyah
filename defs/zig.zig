// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
/// The longest compact form a valid value can have.
const max_compact_length: usize = 10;

fn validateCompact(s: []const u8) ?ErrorKind {
    // Both the national ID and the iqama are ten digits.
    if (checkDigits(s, &.{10})) |e| return e;
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (s[0] != '1' and s[0] != '2') return .structure;
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    if (luhnValid(s)) return null;
    return .checksum;
}
// TESTS
test "covers_worked_cases" {
    try expect("0000000008", .structure);
    try expect("2000000008", .checksum);
}
