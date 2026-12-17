// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
private static E? ValidateCompact(string s)
{
    // Both the national ID and the iqama are ten digits.
    if (CheckDigits(s, 10) is { } shape)
    {
        return shape;
    }
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if (!s.StartsWith('1') && !s.StartsWith('2'))
    {
        return E.Structure;
    }
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return LuhnValid(s) ? null : E.Checksum;
}
// TESTS
/// <summary>Covers worked cases.</summary>
[Fact]
public void CoversWorkedCases()
{
    Assert.Equal(E.Structure, Id.Validate("0000000008"));
    Assert.Equal(E.Checksum, Id.Validate("2000000008"));
}
