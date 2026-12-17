# ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
def validate_compact(s)
  # Both the national ID and the iqama are ten digits.
  shape = check_digits(s, 10)
  return shape if shape
  # The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
  # leading digits are not issued, so they are Structure.
  return :structure unless s.start_with?("1", "2")

  # The tenth digit is a Luhn check over the whole number; failure is Checksum.
  luhn_valid(s) ? nil : :checksum
end
# TESTS
def test_covers_worked_cases
  assert_kind "0000000008", :structure
  assert_kind "2000000008", :checksum
end
