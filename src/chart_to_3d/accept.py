"""Accept everything in an image without looking, at the user's own risk."""

import logging
from uuid import uuid4

from pydantic import BaseModel

from chart_to_3d.model import Chart, NeedsStacking, Stacking
from chart_to_3d.readers.crop import read_crop
from chart_to_3d.session import Opened, panel_id
from chart_to_3d.store import ChangedElsewhere, Status, Store, Work

log = logging.getLogger(__name__)

READABLE = ("bars", "matrix", "lines")


class Accepted(BaseModel):
    """What happened to the charts of one image. `asked` still need the answer about stacked bars."""

    status: Status
    charts: int = 0
    failed: int = 0
    asked: int = 0
    skipped: int = 0


def accept_doubts(chart: Chart) -> None:
    """Take the marks off, but remember which values had them."""
    for value in chart.all_values():
        if value.doubts:
            value.accepted = list(dict.fromkeys([*value.accepted, *value.doubts]))
            value.doubts = []


def accept_image(store: Store, image_id: str, opened: Opened, stacking: Stacking | None) -> Accepted:
    """Read every chart that has no saved work and accept all. Saved corrections are never read over."""
    result = Accepted(status=Status(state="unread"))
    works = {panel: store.load(image_id, panel) for panel in store.panels(image_id)}
    for panel in opened.panels:
        name = panel_id(panel.box)
        if works.get(name):
            continue
        if panel.kind not in READABLE:
            result.skipped += 1
            continue
        reading, answer = read_crop(opened.pixels, opened.texts, opened.panels, panel.box), None
        if isinstance(reading, NeedsStacking) and stacking:
            reading, answer = getattr(reading, stacking), stacking
        if isinstance(reading, Chart):
            works[name] = Work(chart=reading, box=panel.box, stacking=answer)
        elif isinstance(reading, NeedsStacking):
            result.asked += 1
        else:
            result.failed += 1
    for name, work in reversed(works.items()):  # the last one saved is the one that opens: the first chart
        if work:
            accept_doubts(work.chart)
            base, work.stamp = work.stamp, f"{uuid4().hex}-0"
            try:
                store.save(image_id, name, work, base)
            except ChangedElsewhere:  # corrected in a tab during the reading: that version stays
                log.info("kept the version of another tab", extra={"panel": name})
            result.charts += 1
    if opened.panels and result.skipped == len(opened.panels):
        store.mark_unsupported(image_id)
    result.status = store.status(image_id)
    return result
