// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
func validateCompact(s string) ErrorKind {
	// Both the national ID and the iqama are ten digits.
	if e := checkDigits(s, 10); e != none {
		return e
	}
	// The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
	// leading digits are not issued, so they are Structure.
	if s[0] != '1' && s[0] != '2' {
		return Structure
	}
	// The tenth digit is a Luhn check over the whole number; failure is Checksum.
	if luhnValid(s) {
		return none
	}
	return Checksum
}
// TESTS
func TestCoversWorkedCases(t *testing.T) {
	expect(t, "0000000008", Structure)
	expect(t, "2000000008", Checksum)
}
