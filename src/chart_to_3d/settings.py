"""Settings: configs/default.yaml, overridden by CHART3D_* environment variables."""

import os
from functools import lru_cache
from pathlib import Path

from pydantic import BaseModel
from pydantic_settings import (
    BaseSettings,
    PydanticBaseSettingsSource,
    SettingsConfigDict,
    YamlConfigSettingsSource,
)

CONFIG_FILE = Path(__file__).resolve().parents[2] / "configs" / "default.yaml"


class ReadingSettings(BaseModel):
    min_text_score: float
    tick_tolerance_px: float
    series_color_distance: float
    scale_color_distance: float
    tiny_bar_px: float
    source_mismatch: float
    color_mismatch: float
    max_curves: int
    max_curve_points: int
    max_matrix_side: int


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_prefix="CHART3D_", env_nested_delimiter="__", yaml_file=CONFIG_FILE, extra="forbid"
    )

    port: int
    cpu_threads: int
    close_after_s: float
    data_dir: Path | None = None
    reading: ReadingSettings

    @property
    def data_root(self) -> Path:
        """Where saved work goes. Never inside the image folder."""
        if self.data_dir:
            return self.data_dir
        base = os.environ.get("LOCALAPPDATA")
        return (Path(base) if base else Path.home() / ".local" / "share") / "chart-to-3d"

    @classmethod
    def settings_customise_sources(
        cls,
        settings_cls: type[BaseSettings],
        init_settings: PydanticBaseSettingsSource,
        env_settings: PydanticBaseSettingsSource,
        dotenv_settings: PydanticBaseSettingsSource,
        file_secret_settings: PydanticBaseSettingsSource,
    ) -> tuple[PydanticBaseSettingsSource, ...]:
        return init_settings, env_settings, YamlConfigSettingsSource(settings_cls)


@lru_cache
def get_settings() -> Settings:
    """The settings for this process."""
    return Settings()
