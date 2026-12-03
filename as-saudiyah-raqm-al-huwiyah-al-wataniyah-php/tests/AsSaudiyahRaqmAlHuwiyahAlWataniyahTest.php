<?php

declare(strict_types=1);

namespace PublicProjects\AsSaudiyahRaqmAlHuwiyahAlWataniyah\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use PublicProjects\AsSaudiyahRaqmAlHuwiyahAlWataniyah\ErrorKind;
use PublicProjects\AsSaudiyahRaqmAlHuwiyahAlWataniyah\IdentifierException;
use PublicProjects\AsSaudiyahRaqmAlHuwiyahAlWataniyah\AsSaudiyahRaqmAlHuwiyahAlWataniyah;

final class AsSaudiyahRaqmAlHuwiyahAlWataniyahTest extends TestCase
{
    /**
     * Every worked example in spec/index.md, with its documented result (null when valid).
     *
     * @return list<array{string, ?ErrorKind}>
     */
    public static function worked(): array
    {
        return [
            ['1000000008', null],
            ['108765432', ErrorKind::Length],
            ['10876543x2', ErrorKind::Characters],
            ['0000000008', ErrorKind::Structure],
            ['2000000008', ErrorKind::Checksum],
            ['§000000008', ErrorKind::Characters],
        ];
    }

    /**
     * Asserts the result of validate for one value; a null expected kind means valid.
     */
    private function expect(string $value, ?ErrorKind $expected): void
    {
        self::assertSame($expected, AsSaudiyahRaqmAlHuwiyahAlWataniyah::validate($value), $value);
    }

    public function testExampleIsValidAndEveryConstructorAgrees(): void
    {
        $this->expect('1000000008', null);
        self::assertTrue(AsSaudiyahRaqmAlHuwiyahAlWataniyah::isValid('1000000008'));
        $id = AsSaudiyahRaqmAlHuwiyahAlWataniyah::parse('1000000008');
        self::assertSame(AsSaudiyahRaqmAlHuwiyahAlWataniyah::compact('1000000008'), $id->value());
        self::assertSame('1000000008', $id->value());
        self::assertSame($id->value(), (string) $id);
        $again = AsSaudiyahRaqmAlHuwiyahAlWataniyah::tryParse('1000000008');
        self::assertNotNull($again);
        self::assertTrue($id->equals($again));
        self::assertTrue($id->equals(AsSaudiyahRaqmAlHuwiyahAlWataniyah::parse(AsSaudiyahRaqmAlHuwiyahAlWataniyah::compact('1000000008'))));
        self::assertFalse($id->equals($id->value()));
        self::assertSame('"1000000008"', json_encode($id, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    #[DataProvider('worked')]
    public function testWorkedExamples(string $value, ?ErrorKind $expected): void
    {
        $this->expect($value, $expected);
        self::assertSame($expected === null, AsSaudiyahRaqmAlHuwiyahAlWataniyah::isValid($value));
        if ($expected === null) {
            self::assertSame(AsSaudiyahRaqmAlHuwiyahAlWataniyah::compact($value), AsSaudiyahRaqmAlHuwiyahAlWataniyah::parse($value)->value());
        } else {
            try {
                AsSaudiyahRaqmAlHuwiyahAlWataniyah::parse($value);
                self::fail('parse accepted an invalid value');
            } catch (IdentifierException $e) {
                self::assertSame($expected, $e->kind());
            }
            self::assertNull(AsSaudiyahRaqmAlHuwiyahAlWataniyah::tryParse($value));
        }
    }

    #[DataProvider('worked')]
    public function testCompactIsIdempotent(string $value, ?ErrorKind $expected): void
    {
        $once = AsSaudiyahRaqmAlHuwiyahAlWataniyah::compact($value);
        self::assertSame($once, AsSaudiyahRaqmAlHuwiyahAlWataniyah::compact($once));
        $this->expect($once, $expected);
    }

    public function testValidationIsTotal(): void
    {
        $chars = preg_split('//u', '1000000008', -1, PREG_SPLIT_NO_EMPTY);
        self::assertIsArray($chars);
        $n = count($chars);
        $values = [];
        for ($i = 0; $i < $n; $i++) {
            foreach (['é', '€', '𝟘', "\0", 'a', 'Z', '-', ' '] as $replacement) {
                $copy = $chars;
                $copy[$i] = $replacement;
                $values[] = implode('', $copy);
            }
        }
        for ($i = 0; $i + 1 < $n; $i++) {
            foreach (['é', 'ß', 'Ñ', '𝟘'] as $replacement) {
                $values[] = implode('', array_slice($chars, 0, $i)) . $replacement . implode('', array_slice($chars, $i + 2));
            }
        }
        for ($k = 0; $k < 40; $k++) {
            foreach (['0', '9', 'A', 'é', '€', '§'] as $c) {
                $values[] = str_repeat($c, $k);
            }
        }
        // Invalid UTF-8 is a PHP string too.
        $values[] = "\xff\xfe";
        foreach ($values as $value) {
            $result = AsSaudiyahRaqmAlHuwiyahAlWataniyah::validate($value);
            self::assertSame($result === null, AsSaudiyahRaqmAlHuwiyahAlWataniyah::isValid($value));
            $once = AsSaudiyahRaqmAlHuwiyahAlWataniyah::compact($value);
            self::assertSame($once, AsSaudiyahRaqmAlHuwiyahAlWataniyah::compact($once));
            self::assertSame($result, AsSaudiyahRaqmAlHuwiyahAlWataniyah::validate($once));
        }
    }

    public function testErrorsNameTheRuleAndNeverEchoTheInput(): void
    {
        $this->expect('§000000008', ErrorKind::Characters);
        try {
            AsSaudiyahRaqmAlHuwiyahAlWataniyah::parse('§000000008');
            self::fail('parse accepted an invalid value');
        } catch (IdentifierException $e) {
            self::assertSame(ErrorKind::Characters, $e->kind());
            self::assertSame(ErrorKind::Characters->description(), $e->getMessage());
            self::assertStringNotContainsString('§', $e->getMessage());
        }
        self::assertSame('the check digit or check letter does not match', ErrorKind::Checksum->description());
        self::assertSame(
            [ErrorKind::Characters, ErrorKind::Length, ErrorKind::Checksum, ErrorKind::Date, ErrorKind::Structure],
            ErrorKind::cases(),
        );
        foreach (ErrorKind::cases() as $kind) {
            self::assertSame($kind->name, $kind->value);
        }
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    public function testCoversWorkedCases(): void
    {
        $this->expect('0000000008', ErrorKind::Structure);
        $this->expect('2000000008', ErrorKind::Checksum);
    }
}
