"""Number parsing and tick calibration."""

import pytest

from chart_to_3d.axis import calibrate, parse_numbers


@pytest.mark.parametrize(
    ("labels", "expected"),
    [
        (["0,5", "1,0", "1,5"], [0.5, 1.0, 1.5]),
        (["500", "1,000", "1,500"], [500, 1000, 1500]),
        (["2.000", "2.500", "3.000"], [2000, 2500, 3000]),
        (["0.000", "0.005", "0.010"], [0, 0.005, 0.01]),
        (["1.234,5", "2.000,0"], [1234.5, 2000]),
        (["0%", "10%", "−10%"], [0, 10, -10]),
        (["10⁻²", "1e-1", "abc"], [0.01, 0.1, None]),
        (["2018", "2019"], [2018, 2019]),
    ],
)
def test_parse_numbers(labels: list[str], expected: list[float | None]) -> None:
    assert parse_numbers(labels) == pytest.approx(expected)


def test_linear_axis_is_regular() -> None:
    c = calibrate([100, 200, 300], [(100, 0), (200, 10), (300, 20)])
    assert c.regular and not c.log
    assert c.to_value(250) == pytest.approx(15)
    assert c.to_px(5) == pytest.approx(150)


def test_linear_axis_survives_one_bad_label() -> None:
    c = calibrate([100, 200, 300, 400], [(100, 0), (200, 10), (300, 70), (400, 30)])
    assert c.to_value(250) == pytest.approx(15)
    assert not c.regular


def test_labels_snap_to_the_nearest_tick() -> None:
    c = calibrate([100, 200, 300], [(102, 0), (199, 10), (301, 20)])
    assert c.to_value(200) == pytest.approx(10, abs=1e-6)


def test_log_axis() -> None:
    c = calibrate([100, 200, 300], [(100, 1), (200, 0.1), (300, 0.01)])
    assert c.log and c.regular
    assert c.to_value(150) == pytest.approx(10**-0.5)


def test_fewer_than_two_labels_is_not_an_axis() -> None:
    assert calibrate([100, 200], [(100, 0)]) is None
