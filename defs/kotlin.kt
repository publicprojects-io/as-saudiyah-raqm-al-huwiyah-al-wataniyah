// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
private fun validateCompact(s: String): ErrorKind? {
    // Both the national ID and the iqama are ten digits.
    checkDigits(s, 10)?.let { return it }
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (!s.startsWith("1") && !s.startsWith("2")) {
        return ErrorKind.STRUCTURE
    }
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return if (luhnValid(s)) null else ErrorKind.CHECKSUM
}
// TESTS
@Test
fun coversWorkedCases() {
    expect("0000000008", ErrorKind.STRUCTURE)
    expect("2000000008", ErrorKind.CHECKSUM)
}
