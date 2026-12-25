import datetime as dt
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from liturgical_color import advent_one, color, easter  # noqa: E402

D = dt.date


def test_computus():
    assert easter(2026) == D(2026, 4, 5) and easter(2027) == D(2027, 3, 28)
    assert advent_one(2026) == D(2026, 11, 29) and advent_one(2027) == D(2027, 11, 28)


def test_sundays_as_printed():
    assert color("Dom. XVI post Pent., sd.", D(2026, 9, 13)) == "green"
    assert color("Dominica XXVI et ult. post Pent., sd.", D(2026, 11, 22)) == "green"
    assert color("Dom. II post Epiph., sd.", D(2027, 1, 17)) == "green"
    assert color("De Dominica III post Epiph. antic., sd.", D(2027, 1, 23)) == "green"


def test_not_green():
    assert color("In Festo Omnium Sanctorum, d. Iæ cl. cum oct. communi", D(2026, 11, 1)) is None
    assert color("S. Familiæ Jesu, Mariæ et Joseph, dm.", D(2027, 1, 10)) is None
    assert color("Dom. in Septuagesima, sd. IIæ cl.", D(2027, 1, 24)) is None
    assert color("Dom. I Adventus, sd. Iæ cl.", D(2026, 11, 29)) is None
    assert color("Feria II infra Oct. Pentecostes, d. Iæ cl.", D(2027, 5, 17)) is None
    assert color("Feria VI post Oct. Ascensionis, sp.", D(2027, 5, 14)) is None
    assert color("In Nativitate D.N. Jesu Christi", D(2026, 12, 25)) is None
    assert color("", D(2027, 7, 1)) is None


def test_ferias_by_season():
    assert color("Feria II", D(2027, 7, 12)) == "green"           # after Pentecost
    assert color("De Feria", D(2027, 1, 19)) == "green"           # after Epiphany, before Septuagesima
    assert color("De ea", D(2027, 6, 29 - 7)) == "green"
    assert color("De ea (feria of Advent)", D(2026, 12, 23)) is None
    assert color("Feria II", D(2027, 3, 1)) is None                # Lent
    assert color("Feria IV Quatuor Temporum", D(2027, 9, 15)) is None
