// ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
private static function validateCompact(string $s): ?ErrorKind
{
    // Both the national ID and the iqama are ten digits.
    $e = self::checkDigits($s, [10]);
    if ($e !== null) {
        return $e;
    }
    // The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
    // leading digits are not issued, so they are Structure.
    if ($s[0] !== '1' && $s[0] !== '2') {
        return ErrorKind::Structure;
    }
    // The tenth digit is a Luhn check over the whole number; failure is Checksum.
    return self::luhnValid($s) ? null : ErrorKind::Checksum;
}
// TESTS
public function testCoversWorkedCases(): void
{
    $this->expect('0000000008', ErrorKind::Structure);
    $this->expect('2000000008', ErrorKind::Checksum);
}
