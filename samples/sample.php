<?php

declare(strict_types=1);

namespace Autumn\Orchard;

use DateTimeImmutable;

/** Ripeness of an orchard apple. */
enum Ripeness: string
{
    case Green = 'green';
    case Ready = 'ready';
    case Fallen = 'fallen';
}

final class Apple
{
    public const BUSHEL = 126;

    public function __construct(
        private readonly string $variety = 'cortland',
        public float $massG = 180.5,
    ) {
    }

    public function label(int $count, ?string $note = null): string
    {
        // interpolation, escapes, and null coalescing in one line
        $season = $count > self::BUSHEL ? "surplus" : 'scarce';
        return "{$this->variety}: {$count} ({$season})" . ($note ?? "\n");
    }
}

function press(Apple ...$apples): array
{
    $pressed = array_map(
        fn (Apple $a): float => round($a->massG * 0.6, 2),
        $apples,
    );
    return array_filter($pressed, static fn ($ml) => $ml > 0.0);
}

$harvest = new Apple(variety: 'honeycrisp');
$picked = new DateTimeImmutable('2026-10-04');

echo match (Ripeness::Ready) {
    Ripeness::Green => 'wait',
    Ripeness::Ready, Ripeness::Fallen => $harvest->label(3, $picked->format('D')),
};
