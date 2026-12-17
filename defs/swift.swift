// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
private func validateCompact(_ s: [UInt8]) -> ErrorKind? {
    // Both the national ID and the iqama are ten digits.
    if let e = checkDigits(s, 10) {
        return e
    }
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if s[0] != UInt8(ascii: "1") && s[0] != UInt8(ascii: "2") {
        return .structure
    }
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return luhnValid(s) ? nil : .checksum
}
// TESTS
func testCoversWorkedCases() {
    expect("0000000008", .structure)
    expect("2000000008", .checksum)
}
