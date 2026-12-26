#!/usr/bin/env python3
"""The colour of today's Mass, read from the Ordo line (pre-1955 rubrics: Divino Afflatu, 1911; Missale
Romanum, Rubricae generales XVIII, De coloribus). Only green, red and violet are inferred; white days,
Holy Thursday, Good Friday (black) and Holy Saturday return None, and the screen keeps Marian Nocturne.

The office of the day is the Ordo's first column (`feast` in ordo.json). Commemorations never change it.

Green: a Sunday after Epiphany or Pentecost, kept or anticipated, not within an octave; or a plain feria
  ("De ea", "De eo", "Feria II") from 14 January to the Saturday before Septuagesima, or from the Monday
  after Trinity Sunday to the Saturday before Advent, outside octaves, Ember Days, Rogations and vigils.
Red: Pentecost Sunday, its vigil (the Mass after the prophecies) and its octave; feasts of martyrs (the
  Ordo's M, MM, EM, PM, VM, Mart., Martyr), of apostles and evangelists (St John Ap. and Ev. on 27
  December, the Conversion of St Paul, the Chair of St Peter and St Peter's Chains are white); the
  Finding and Exaltation of the Holy Cross (dedications of churches, even of apostles' basilicas, are white); the Most Precious Blood; the Holy Innocents on a Sunday, and
  their octave day.
Violet: Sundays and ferias of Advent; Christmas Eve; Septuagesima to the Wednesday of Holy Week
  (Septuagesima, Sexagesima and Quinquagesima, Ash Wednesday, Lent, Passiontide, and Palm Sunday, which
  was violet before the 1955 reform); Ember Days outside Pentecost; vigils (except the Epiphany,
  Ascension and Pentecost); the Holy Innocents on a weekday.
A saint's or mystery's feast in the first column takes the day in any season: a martyr in Lent is red,
and a confessor in Advent is not inferred.

    python3 tools/liturgical_color.py data/daily/YYYY-MM-DD/ordo.json [--write]
"""
from __future__ import annotations

import datetime as dt
import json
import re
import sys

SUNDAY_GREEN = re.compile(r"\b(Dom\.?|Dominica)\b.*\bpost\s+(Epiph|Pent)", re.I)
FERIA = re.compile(r"^\s*(De\s+(ea|eo|Feria)|Feria|Sabbatum)\b", re.I)   # "De ea"/"De eo" is how the Ordo prints a feria
NOT_GREEN = re.compile(r"infra\s+Oct|Octav|Quadrag|Advent|Ciner|Quat|Q\.T\.|Major|Rogation|Vigil|post\s+Oct|Paschæ|Pasch", re.I)
TRIDUUM = re.compile(r"Cœna|Coena|Cena\s+Domini|Parasceve|Sabbato\s+Sancto|Sabbatum\s+Sanctum", re.I)
PENTECOST = re.compile(r"Pentecost", re.I)
CROSS_BLOOD = re.compile(r"(Inventio|Exaltatio)\w*\s+S(anctæ|\.)\s*Crucis|Pretios\w*\s+Sanguinis", re.I)
INNOCENTS = re.compile(r"Innocentium", re.I)
APOSTLE = re.compile(r"\bApp?\.|Apostol|\bEv\.|Evangelist", re.I)
WHITE_APOSTLE = re.compile(r"Joannis\s+(Ap\w*\.?\s+)?et\s+Ev|Conversio\w*\s+S\.\s*Pauli|Cathedr\w*\s+S\.\s*Petri|"
                           r"Petri\s+ad\s+Vincula", re.I)
MARTYR = re.compile(r"\b(M{1,2}|[EPV]M|E{2}MM|VVMM|Mart\.?|Martyr\w*|Protomartyr\w*)\b")
VIOLET_SUNDAY = re.compile(r"Advent|Septuages|Sexages|Quinquages|Quadrages|Passionis|Palmis", re.I)
VIOLET_DAY = re.compile(r"Ciner|Quadrag|Hebd\w*\.?\s+(Maj|Sanct)|Passion", re.I)
EMBER = re.compile(r"Quat\w*\s+Temp|Q\.\s?T\.", re.I)
VIGIL = re.compile(r"^\s*(In\s+)?Vigil", re.I)
VIGIL_NOT_VIOLET = re.compile(r"Epiph|Ascens|Pentecost", re.I)
DEDICATION = re.compile(r"Dedicat", re.I)
CHRISTMAS_EVE = re.compile(r"Vigil\w*\s+Nativ", re.I)
NOTES = {
    "green": "green: a Sunday or feria after Epiphany or Pentecost",
    "red": "red: Pentecost, a martyr, an apostle or evangelist, the Holy Cross or the Precious Blood",
    "violet": "violet: Advent, Septuagesima to Holy Week, an Ember Day, a vigil, or the Holy Innocents on a weekday",
}


def easter(y: int) -> dt.date:
    """Gregorian computus (Anonymous / Meeus)."""
    a, b, c = y % 19, y // 100, y % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    month = (h + l - 7 * m + 114) // 31
    day = (h + l - 7 * m + 114) % 31 + 1
    return dt.date(y, month, day)


def advent_one(y: int) -> dt.date:
    christmas = dt.date(y, 12, 25)
    return christmas - dt.timedelta(days=(christmas.weekday() + 1) % 7 or 7) - dt.timedelta(weeks=3)


def green_season(d: dt.date) -> bool:
    e = easter(d.year)
    septuagesima, trinity = e - dt.timedelta(days=63), e + dt.timedelta(days=56)
    return (dt.date(d.year, 1, 14) <= d < septuagesima) or (trinity < d < advent_one(d.year))


def violet_season(d: dt.date) -> bool:
    """Advent (to 23 December), or Septuagesima to the Wednesday of Holy Week."""
    e = easter(d.year)
    return (advent_one(d.year) <= d <= dt.date(d.year, 12, 23)) or (e - dt.timedelta(days=63) <= d <= e - dt.timedelta(days=4))


def _without_marian_titles(f: str) -> str:
    """Drop the Blessed Virgin's titles so their M is not read as a martyr's."""
    return re.sub(r"B\.\s*M\.\s*V\.?|B\.\s*V\.\s*M\.?", " ", f)


def color(feast: str | None, day: dt.date) -> str | None:
    f = (feast or "").strip()
    if not f or TRIDUUM.search(f):
        return None
    plain = _without_marian_titles(f)
    if PENTECOST.search(f) and not re.search(r"post\s+Pent", f, re.I):
        return "red"                                      # Pentecost, its vigil and its octave
    if CROSS_BLOOD.search(f):
        return "red"
    if INNOCENTS.search(f):
        return "red" if day.weekday() == 6 or re.match(r"^\s*(In\s+)?Oct(av\w*|\.)", f, re.I) else "violet"
    if CHRISTMAS_EVE.search(f):
        return "violet"
    if VIGIL.search(f):
        return None if VIGIL_NOT_VIOLET.search(f) else "violet"
    if DEDICATION.search(f):
        return None                                       # dedications of churches are white
    if (APOSTLE.search(plain) and not WHITE_APOSTLE.search(f)) or MARTYR.search(plain):
        return "red"
    if SUNDAY_GREEN.search(f) and not re.search(r"infra\s+Oct", f, re.I):
        return "green"
    if FERIA.search(f) and not NOT_GREEN.search(f) and green_season(day):
        return "green"
    if re.search(r"\b(Dom\.?|Dominica)\b", f, re.I) and VIOLET_SUNDAY.search(f):
        return "violet"
    if VIOLET_DAY.search(f) or EMBER.search(f):
        return "violet"
    if FERIA.search(f) and violet_season(day) and not re.search(r"infra\s+Oct", f, re.I):
        return "violet"
    return None


def main(argv: list[str]) -> int:
    if not argv:
        print(__doc__)
        return 2
    path = argv[0]
    o = json.load(open(path, encoding="utf-8"))
    c = color(o.get("feast"), dt.date.fromisoformat(o["date"]))
    print(f"{o['date']} {o.get('feast')!r}: {c or 'not inferred'}")
    if "--write" in argv:
        o["liturgical_color"] = c
        o["liturgical_color_note"] = ((NOTES[c] + ", read from the Ordo's first column by tools/liturgical_color.py")
                                      if c else "not inferred from the Ordo's first column (white days and the "
                                      "Triduum keep Marian Nocturne)")
        json.dump(o, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
