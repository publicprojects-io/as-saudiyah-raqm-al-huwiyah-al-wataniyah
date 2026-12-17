// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
function validateCompact(s: string): ErrorKind | null {
    // Both the national ID and the iqama are ten digits.
    const e = checkDigits(s, [10]);
    if (e) return e;
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (!s.startsWith("1") && !s.startsWith("2")) return "Structure";
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return luhnValid(s) ? null : "Checksum";
}
// TESTS
test("covers worked cases", () => {
    expect(validate("0000000008")).toEqual({ valid: false, error: "Structure" });
    expect(validate("2000000008")).toEqual({ valid: false, error: "Checksum" });
});
