package io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah

import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah.Companion.compact
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah.Companion.isValid
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah.Companion.parse
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah.Companion.parseOrNull
import io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah.AsSaudiyahRaqmAlHuwiyahAlWataniyah.Companion.validate
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

class AsSaudiyahRaqmAlHuwiyahAlWataniyahTest {
    /** Every worked example in spec/index.md, with its documented result (null when valid). */
    private val worked: List<Pair<String, ErrorKind?>> = listOf(
            "1000000008" to null,
            "108765432" to ErrorKind.LENGTH,
            "10876543x2" to ErrorKind.CHARACTERS,
            "0000000008" to ErrorKind.STRUCTURE,
            "2000000008" to ErrorKind.CHECKSUM,
            "\u00a7000000008" to ErrorKind.CHARACTERS,
    )

    /** Asserts the result of validate for one value; a null expected kind means valid. */
    private fun expect(value: String, expected: ErrorKind?) {
        assertEquals(expected, validate(value), value)
    }

    @Test
    fun exampleIsValidAndEveryConstructorAgrees() {
        expect("1000000008", null)
        assertTrue(isValid("1000000008"))
        val id = parse("1000000008")
        assertEquals(compact("1000000008"), id.value)
        assertEquals("1000000008", id.value)
        assertEquals(id.value, id.toString())
        assertEquals(id, parseOrNull("1000000008"))
        assertEquals(id.hashCode(), assertNotNull(parseOrNull("1000000008")).hashCode())
        assertEquals(0, id.compareTo(parse("1000000008")))
    }

    @Test
    fun workedExamples() {
        for ((value, expected) in worked) {
            expect(value, expected)
            assertEquals(expected == null, isValid(value), value)
            if (expected == null) {
                assertEquals(compact(value), parse(value).value, value)
            } else {
                val thrown = assertFailsWith<IdentifierException>(value) { parse(value) }
                assertEquals(expected, thrown.kind, value)
                assertNull(parseOrNull(value), value)
            }
        }
    }

    @Test
    fun compactIsIdempotent() {
        for ((value, expected) in worked) {
            val once = compact(value)
            assertEquals(once, compact(once), value)
            expect(once, expected)
        }
    }

    @Test
    fun validationIsTotal() {
        val chars = "1000000008".codePoints().toArray().map { String(Character.toChars(it)) }
        for (i in chars.indices) {
            for (replacement in listOf("\u00e9", "\u20ac", "\ud835\udfd8", "\u0000", "a", "Z", "-", " ")) {
                val value = chars.toMutableList().also { it[i] = replacement }.joinToString("")
                validate(value)
                compact(value)
            }
        }
        for (i in 0 until chars.size - 1) {
            for (replacement in listOf("\u00e9", "\u00df", "\u00d1", "\ud835\udfd8")) {
                val value = chars.subList(0, i).joinToString("") + replacement +
                    chars.subList(i + 2, chars.size).joinToString("")
                validate(value)
            }
        }
        for (n in 0 until 40) {
            for (c in listOf("0", "9", "A", "\u00e9", "\u20ac", "\u00a7")) {
                validate(c.repeat(n))
            }
        }
    }

    @Test
    fun errorsNameTheRuleAndNeverEchoTheInput() {
        expect("\u00a7000000008", ErrorKind.CHARACTERS)
        val thrown = assertFailsWith<IdentifierException> { parse("\u00a7000000008") }
        assertEquals(ErrorKind.CHARACTERS, thrown.kind)
        assertEquals(ErrorKind.CHARACTERS.description, thrown.message)
        assertFalse(assertNotNull(thrown.message).contains("\u00a7"))
        assertEquals("the check digit or check letter does not match", ErrorKind.CHECKSUM.description)
        assertEquals(
            listOf(ErrorKind.CHARACTERS, ErrorKind.LENGTH, ErrorKind.CHECKSUM, ErrorKind.DATE, ErrorKind.STRUCTURE),
            ErrorKind.entries.toList(),
        )
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    @Test
    fun coversWorkedCases() {
        expect("0000000008", ErrorKind.STRUCTURE)
        expect("2000000008", ErrorKind.CHECKSUM)
    }
}
