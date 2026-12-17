/**
 * Validate the National Identification Number of Saudi Arabia (رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah)).
 *
 * <p>Ten digits. The first digit is 1 for a Saudi citizen and 2 for a resident (the iqama number), and
 * the last digit is a check digit under the Luhn algorithm: counting from the right, every second
 * digit is doubled (subtracting 9 when the result exceeds 9), and the total must be a multiple of
 * 10.
 *
 * <p>Ten digits beginning 1 (a citizen) or 2 (a resident, the iqama number), and a Luhn check.
 *
 * <p>The rules are tried in order and the first one broken is reported:
 *
 * <ul>
 *   <li>{@link ErrorKind#CHARACTERS}: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.</li>
 *   <li>{@link ErrorKind#LENGTH}: too few or too many characters once separators are removed.</li>
 *   <li>{@link ErrorKind#STRUCTURE}: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.</li>
 *   <li>{@link ErrorKind#CHECKSUM}: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.</li>
 * </ul>
 *
 * <p>Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A
 * value that passes is well formed; it does not prove that the identifier was issued.
 *
 * <p>This package is the Java twin of the Rust crate {@code as-saudiyah-raqm-al-huwiyah-al-wataniyah}: same rules, same error
 * kinds, same worked examples. The contract is in {@code spec/index.md}.
 */
package io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah;
