import Foundation
import XCTest
import PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah

final class AsSaudiyahRaqmAlHuwiyahAlWataniyahTests: XCTestCase {
    /// Every worked example in spec/index.md, with its documented result (nil when valid).
    let worked: [(String, ErrorKind?)] = [
        ("1000000008", nil),
        ("108765432", .length),
        ("10876543x2", .characters),
        ("0000000008", .structure),
        ("2000000008", .checksum),
        ("§000000008", .characters),
    ]

    /// Asserts the result of `validate` for one value; nil means valid.
    func expect(_ value: String, _ want: ErrorKind?, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(value), want, "validate(\(value.debugDescription))", file: file, line: line)
    }

    /// Asserts that two strings have the same UTF-8 bytes (String == would allow canonical
    /// equivalents).
    func sameBytes(_ a: String, _ b: String, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(Array(a.utf8), Array(b.utf8), "\(a.debugDescription) != \(b.debugDescription)", file: file, line: line)
    }

    func testExampleIsValidAndEveryConstructorAgrees() throws {
        expect("1000000008", nil)
        XCTAssertTrue(AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid("1000000008"))
        let id = try AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse("1000000008")
        sameBytes(id.value, AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact("1000000008"))
        sameBytes(id.value, "1000000008")
        sameBytes(id.description, id.value)
        XCTAssertEqual(AsSaudiyahRaqmAlHuwiyahAlWataniyah("1000000008"), id)
        XCTAssertEqual(AsSaudiyahRaqmAlHuwiyahAlWataniyah(id.description), id)
        XCTAssertEqual(try AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact("1000000008")), id, "two spellings of one identifier differ")
        XCTAssertEqual(Set([id, try AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact("1000000008"))]).count, 1)
        XCTAssertFalse(id < id)
        let data = try JSONEncoder().encode([id])
        let encoder = JSONEncoder()
        encoder.outputFormatting = .withoutEscapingSlashes
        XCTAssertEqual(String(decoding: try encoder.encode([id]), as: UTF8.self), "[\"1000000008\"]")
        XCTAssertEqual(try JSONDecoder().decode([AsSaudiyahRaqmAlHuwiyahAlWataniyah].self, from: data), [id])
        XCTAssertThrowsError(try JSONDecoder().decode([AsSaudiyahRaqmAlHuwiyahAlWataniyah].self, from: Data("[\"§000000008\"]".utf8)))
    }

    func testWorkedExamples() {
        for (value, want) in worked {
            expect(value, want)
            XCTAssertEqual(AsSaudiyahRaqmAlHuwiyahAlWataniyah.isValid(value), want == nil, "isValid(\(value.debugDescription)) disagrees with validate")
            XCTAssertEqual(AsSaudiyahRaqmAlHuwiyahAlWataniyah(value) == nil, want != nil)
            do {
                let id = try AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse(value)
                XCTAssertNil(want, "parse(\(value.debugDescription)) accepted")
                sameBytes(id.value, AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(value))
            } catch {
                XCTAssertEqual(error as? ErrorKind, want, "parse(\(value.debugDescription)) threw \(error)")
            }
        }
    }

    func testCompactIsIdempotent() {
        for (value, want) in worked {
            let once = AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(value)
            sameBytes(AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(once), once)
            expect(once, want)
        }
    }

    func testValidationIsTotal() {
        let scalars = Array("1000000008".unicodeScalars)
        let replacements: [Unicode.Scalar] = ["é", "€", "𝟘", "\u{0}", "a", "Z", "-", " ", "\u{301}"]
        for i in scalars.indices {
            for r in replacements {
                var copied = scalars
                copied[i] = r
                let value = String(String.UnicodeScalarView(copied))
                _ = AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(value)
                _ = AsSaudiyahRaqmAlHuwiyahAlWataniyah.compact(value)
                _ = AsSaudiyahRaqmAlHuwiyahAlWataniyah(value)
            }
        }
        for i in 0..<max(scalars.count - 1, 0) {
            for r in ["é", "ß", "Ñ", "𝟘", "e\u{301}", "🇬🇧"] {
                let value = String(String.UnicodeScalarView(scalars[..<i])) + r + String(String.UnicodeScalarView(scalars[(i + 2)...]))
                _ = AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(value)
            }
        }
        for n in 0..<40 {
            for c in ["0", "9", "A", "é", "€", "§"] {
                _ = AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(String(repeating: c, count: n))
            }
        }
        // Swift strings are always valid Unicode; decoding invalid UTF-8 gives U+FFFD.
        _ = AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate(String(decoding: [0xFF, 0xFE], as: UTF8.self))
    }

    func testErrorsNameTheRuleAndNeverEchoTheInput() {
        let error = AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate("§000000008")
        XCTAssertEqual(error, .characters)
        XCTAssertEqual(error?.description, "characters that cannot appear in this identifier")
        XCTAssertFalse(String(describing: error).contains("§"))
        XCTAssertEqual(ErrorKind.checksum.description, "the check digit or check letter does not match")
        XCTAssertEqual(ErrorKind.allCases.map(\.rawValue), ["Characters", "Length", "Checksum", "Date", "Structure"])
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    func testCoversWorkedCases() {
        expect("0000000008", .structure)
        expect("2000000008", .checksum)
    }
}
