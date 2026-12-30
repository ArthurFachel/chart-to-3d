"""Shared fixtures."""

import socket
from pathlib import Path

import cv2
import numpy as np
import pytest

FIGURES = Path(__file__).parent / "fixtures" / "figures"


def pytest_addoption(parser: pytest.Parser) -> None:
    parser.addoption("--results", default="", help="file where the acceptance table is written")
    parser.addoption("--shots", default="", help="folder where the browser tests save screenshots")


@pytest.fixture
def block_network(monkeypatch: pytest.MonkeyPatch) -> None:
    def refuse(*_args: object, **_kwargs: object) -> None:
        raise OSError("network blocked by test")

    monkeypatch.setattr(socket.socket, "connect", refuse)
    monkeypatch.setattr(socket, "getaddrinfo", refuse)


@pytest.fixture(scope="session")
def countries_left() -> np.ndarray:
    return cv2.imread(str(FIGURES / "countries.png"))[90:690, :890]
