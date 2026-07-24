"""Autumn inventory - sample coverage file."""

import math
from typing import ClassVar


FALL_MONTHS = ("september", "october", "november")


class Leaf:
    """A single fallen leaf."""

    kinds: ClassVar[int] = 0

    def __init__(self, color: str = "russet", mass_g: float = 0.65) -> None:
        self.color = color
        self.mass_g = mass_g

    @property
    def crisp(self) -> bool:
        # fake physics: light leaves are crisp
        return self.mass_g < 0.5


def rake(leaves: list[Leaf], *, min_mass: float = 0.5) -> dict[str, int]:
    pile: dict[str, int] = {}
    for leaf in leaves:
        if leaf.mass_g >= min_mass:
            pile[leaf.color] = pile.get(leaf.color, 0) + 1
    print(f"raked {len(pile)} colors at {math.pi:.2f} rad")
    return pile
