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


def test_white_days_are_not_inferred():
    assert color("In Festo Omnium Sanctorum, d. Iæ cl. cum oct. communi", D(2026, 11, 1)) is None
    assert color("S. Familiæ Jesu, Mariæ et Joseph, dm.", D(2027, 1, 10)) is None
    assert color("Feria VI post Oct. Ascensionis, sp.", D(2027, 5, 14)) is None
    assert color("In Nativitate D.N. Jesu Christi", D(2026, 12, 25)) is None
    assert color("In Conceptione Immaculata B.M.V., d. Iæ cl. cum Oct. communi", D(2026, 12, 8)) is None
    assert color("S. Joannis Ap. et Ev., d. IIæ cl. cum oct. simp.", D(2026, 12, 27)) is None
    assert color("In Cathedra S. Petri Ap. Romæ, dm.", D(2027, 1, 18)) is None
    assert color("In Conversione S. Pauli Ap., dm.", D(2027, 1, 25)) is None
    assert color("In Dedicatione Basilicarum SS. Petri & Pauli App., dm.", D(2026, 11, 18)) is None
    assert color("S. Joseph Sponsi B.M.V. C, d. Iæ cl.", D(2027, 3, 19)) is None
    assert color("S. Francisci Xaverii C, dm.", D(2026, 12, 3)) is None      # a confessor in Advent
    assert color("In Vigilia Epiphaniæ, sd.", D(2027, 1, 5)) is None
    assert color("", D(2027, 7, 1)) is None


def test_triduum_is_not_inferred():
    assert color("Feria V in Cœna Domini, d. Iæ cl.", D(2027, 3, 25)) is None
    assert color("Feria VI in Parasceve, d. Iæ cl.", D(2027, 3, 26)) is None
    assert color("Sabbato Sancto, d. Iæ cl.", D(2027, 3, 27)) is None


def test_red():
    assert color("S. Stephani Protomartyris, d. IIæ cl. cum oct. simp.", D(2026, 12, 26)) == "red"
    assert color("S. Thomæ EM, d.", D(2026, 12, 29)) == "red"
    assert color("SS. Proti et Hyacinthi MM, sp.", D(2026, 9, 11)) == "red"
    assert color("S. Catharinæ VM, d.", D(2026, 11, 25)) == "red"
    assert color("S. Lini PM, sd.", D(2026, 9, 23)) == "red"
    assert color("S. Andreæ Ap., d. IIæ cl.", D(2026, 11, 30)) == "red"
    assert color("S. Marci Ev., d. IIæ cl. · Litaniæ Majores", D(2027, 4, 25)) == "red"
    assert color("Exaltatio S. Crucis, dm.", D(2026, 9, 14)) == "red"
    assert color("In Inventione S. Crucis, d. IIæ cl.", D(2027, 5, 3)) == "red"
    assert color("Pretiosissimi Sanguinis D.N.J.C., d. Iæ cl.", D(2027, 7, 1)) == "red"
    assert color("In Vigilia Pentecostes, sd. Iæ cl.", D(2027, 5, 15)) == "red"
    assert color("Dominica Pentecostes, d. Iæ cl. cum Octava priv. Ii ord.", D(2027, 5, 16)) == "red"
    assert color("Feria II infra Oct. Pentecostes, d. Iæ cl.", D(2027, 5, 17)) == "red"
    assert color("Sabbatum infra Oct. Pentecostes, sd.", D(2027, 5, 22)) == "red"
    assert color("SS. Perpetuæ et Felicitatis MM, d.", D(2027, 3, 6)) == "red"       # a martyr takes a Lenten day
    assert color("In Oct. SS. Innocentium, sp.", D(2027, 1, 4)) == "red"


def test_violet():
    assert color("Dom. I Adventus, sd. Iæ cl.", D(2026, 11, 29)) == "violet"
    assert color("Dom. III Adventus (Gaudete), sd. IIæ cl.", D(2026, 12, 13)) == "violet"
    assert color("De ea, sp.", D(2026, 12, 18)) == "violet"
    assert color("De eo, sp.", D(2026, 12, 19)) == "violet"
    assert color("In Vigilia Nativitatis Domini, sp. usque ad Laudes, quæ fiunt dup.", D(2026, 12, 24)) == "violet"
    assert color("Sanctorum Innocentium MM, d. IIæ cl. cum oct. simp.", D(2026, 12, 28)) == "violet"   # a Monday
    assert color("Sanctorum Innocentium MM, d. IIæ cl. cum oct. simp.", D(2025, 12, 28)) == "red"     # a Sunday
    assert color("Dom. in Septuagesima, sd. IIæ cl.", D(2027, 1, 24)) == "violet"
    assert color("Dies Cinerum, sp. Feria Major Privilegiata", D(2027, 2, 10)) == "violet"
    assert color("Dom. Passionis, sd. Iæ cl.", D(2027, 3, 14)) == "violet"
    assert color("Dom. in Palmis, sd. Iæ cl.", D(2027, 3, 21)) == "violet"
    assert color("De ea, sp. Feria Major Privilegiata", D(2027, 3, 24)) == "violet"
    assert color("Vigilia S. Andreæ antic., sp.", D(2026, 11, 28)) == "violet"
    assert color("In Vigilia Assumptionis B.M.V., sp.", D(2027, 8, 14)) == "violet"
    assert color("Feria IV Quatuor Temporum", D(2027, 9, 15)) == "violet"


def test_ferias_by_season():
    assert color("Feria II", D(2027, 7, 12)) == "green"           # after Pentecost
    assert color("De Feria", D(2027, 1, 19)) == "green"           # after Epiphany, before Septuagesima
    assert color("De ea", D(2027, 6, 29 - 7)) == "green"
    assert color("De ea (feria of Advent)", D(2026, 12, 23)) == "violet"
    assert color("Feria II", D(2027, 3, 1)) == "violet"            # Lent
