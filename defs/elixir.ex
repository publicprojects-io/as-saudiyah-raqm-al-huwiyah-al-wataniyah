# ==== as-saudiyah-raqm-al-huwiyah-al-wataniyah
defp validate_compact(s) do
  # Both the national ID and the iqama are ten digits.
  with :ok <- check_digits(s, [10]) do
    cond do
      # The first digit is the holder type: 1 for a Saudi citizen, 2 for a resident. Other
      # leading digits are not issued, so they are Structure.
      not String.starts_with?(s, "1") and not String.starts_with?(s, "2") ->
        {:error, :structure}

      # The tenth digit is a Luhn check over the whole number; failure is Checksum.
      luhn_valid(s) ->
        :ok

      true ->
        {:error, :checksum}
    end
  end
end
# TESTS
test "covers worked cases" do
  expect("0000000008", :structure)
  expect("2000000008", :checksum)
end
