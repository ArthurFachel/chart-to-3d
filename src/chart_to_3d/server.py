"""The local server. It listens on this computer only and refuses requests from other sites."""

import asyncio
import logging
import mimetypes
from collections.abc import AsyncIterator, Awaitable, Callable
from pathlib import Path
from typing import Annotated
from urllib.parse import urlsplit

from fastapi import FastAPI, Request, Response
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from chart_to_3d.accept import Accepted, accept_image
from chart_to_3d.export import build_html, crop_png
from chart_to_3d.folder import ImageGone, ImageRef
from chart_to_3d.imaging import UnreadableImage, load_image
from chart_to_3d.manual import Marks
from chart_to_3d.model import Box, Kind, Reading, Stacking
from chart_to_3d.readers.crop import read_crop, read_marks
from chart_to_3d.session import Session, UnknownImage, panel_id, pick_folder
from chart_to_3d.settings import Settings
from chart_to_3d.store import BadId, ChangedElsewhere, Status, Store, Work

log = logging.getLogger(__name__)
APP_NAME = "chart-to-3d"
STATIC = Path(__file__).parent / "static"
_LOCAL = {"127.0.0.1", "localhost"}
_HEADERS = {
    "Content-Security-Policy": (
        "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; "
        "font-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"
    ),
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
}


class FolderIn(BaseModel):
    path: str = Field(min_length=1)


class ImageOut(BaseModel):
    id: str
    name: str
    status: Status


class FolderOut(BaseModel):
    path: str | None
    images: list[ImageOut]


class PanelOut(BaseModel):
    id: str
    box: Box
    kind: Kind


class PanelsOut(BaseModel):
    width: int
    height: int
    panels: list[PanelOut]


class ReadIn(BaseModel):
    box: Box
    kind: Kind | None = None
    stacking: Stacking | None = None


class AcceptIn(BaseModel):
    stacking: Stacking | None = None


class ManualIn(BaseModel):
    box: Box
    marks: Annotated[Marks, Field()]


class ReadOut(BaseModel):
    panel_id: str
    reading: Reading


def _error(status: int, code: str) -> JSONResponse:
    return JSONResponse({"error": code}, status, headers=_HEADERS)


def _usable(box: Box, width: int, height: int) -> bool:
    x0, y0, x1, y1 = box
    return 0 <= x0 < x1 <= width + 1 and 0 <= y0 < y1 <= height + 1 and x1 - x0 >= 40 and y1 - y0 >= 40


def create_app(settings: Settings) -> FastAPI:
    """The app for one user, with its data under `settings.data_root`."""
    app = FastAPI(title="chart-to-3d", docs_url=None, redoc_url=None, openapi_url=None)
    session = Session(Store(settings.data_root))
    app.state.tabs = tabs = [0]
    """How many browser tabs are open, so that the program can close with the last one."""

    @app.middleware("http")
    async def only_this_computer(
        request: Request, call_next: Callable[[Request], Awaitable[Response]]
    ) -> Response:
        host = request.headers.get("host", "")
        if urlsplit(f"//{host}").hostname not in _LOCAL:
            return _error(403, "bad_host")
        origin = request.headers.get("origin")
        if request.method not in ("GET", "HEAD") and origin and urlsplit(origin).netloc != host:
            return _error(403, "bad_origin")
        response = await call_next(request)
        response.headers.update(_HEADERS)
        return response

    @app.exception_handler(ImageGone)
    def gone(_request: Request, _exc: ImageGone) -> JSONResponse:
        return _error(410, "image_gone")

    @app.exception_handler(UnknownImage)
    def unknown(_request: Request, _exc: UnknownImage) -> JSONResponse:
        return _error(404, "unknown_image")

    @app.exception_handler(UnreadableImage)
    def unreadable(_request: Request, _exc: UnreadableImage) -> JSONResponse:
        return _error(422, "unreadable_image")

    @app.exception_handler(NotADirectoryError)
    def no_folder(_request: Request, _exc: NotADirectoryError) -> JSONResponse:
        return _error(404, "folder_not_found")

    @app.exception_handler(PermissionError)
    def forbidden(_request: Request, _exc: PermissionError) -> JSONResponse:
        return _error(403, "no_permission")

    def listed(refs: list[ImageRef]) -> FolderOut:
        images = [ImageOut(id=r.id, name=r.name, status=session.store.status(r.id)) for r in refs]
        return FolderOut(path=str(session.folder) if session.folder else None, images=images)

    @app.get("/api/hello")
    def hello() -> dict[str, str]:
        """How a second copy finds out that the program is already running."""
        return {"app": APP_NAME}

    @app.get("/api/alive")
    async def alive() -> StreamingResponse:
        """Each tab keeps this open for as long as it exists."""

        async def beat() -> AsyncIterator[str]:
            tabs[0] += 1
            try:
                while True:
                    yield ": \n\n"
                    await asyncio.sleep(5)
            finally:
                tabs[0] -= 1

        return StreamingResponse(
            beat(), media_type="text/event-stream", headers={"Cache-Control": "no-store"}
        )

    @app.get("/api/folder")
    def get_folder() -> FolderOut:
        return listed(session.refresh())

    @app.post("/api/folder")
    def set_folder(body: FolderIn) -> FolderOut:
        return listed(session.open_folder(Path(body.path.strip().strip('"'))))

    @app.post("/api/folder/pick")
    def pick() -> FolderOut | None:
        folder = pick_folder()
        return listed(session.open_folder(folder)) if folder else None

    @app.get("/api/images/{image_id}/file")
    def image_file(image_id: str) -> FileResponse:
        path = session.file(image_id)
        return FileResponse(path, media_type=mimetypes.guess_type(path.name)[0])

    @app.get("/api/images/{image_id}/panels")
    def panels(image_id: str) -> PanelsOut:
        opened = session.open(image_id)
        height, width = opened.pixels.shape[:2]
        found = [PanelOut(id=panel_id(p.box), box=p.box, kind=p.kind) for p in opened.panels]
        if found and all(p.kind in ("scatter", "other") for p in found):
            session.store.mark_unsupported(image_id)
        return PanelsOut(width=width, height=height, panels=found)

    @app.post("/api/images/{image_id}/read", response_model=ReadOut)
    def read(image_id: str, body: ReadIn) -> ReadOut | JSONResponse:
        opened = session.open(image_id)
        height, width = opened.pixels.shape[:2]
        if not _usable(body.box, width, height):
            return _error(422, "bad_box")
        reading = read_crop(opened.pixels, opened.texts, opened.panels, body.box, body.kind, body.stacking)
        return ReadOut(panel_id=panel_id(body.box), reading=reading)

    @app.post("/api/images/{image_id}/manual", response_model=ReadOut)
    def manual(image_id: str, body: ManualIn) -> ReadOut | JSONResponse:
        opened = session.open(image_id)
        height, width = opened.pixels.shape[:2]
        if not _usable(body.box, width, height):
            return _error(422, "bad_box")
        reading = read_marks(opened.pixels, opened.texts, body.box, body.marks)
        return ReadOut(panel_id=panel_id(body.box), reading=reading)

    @app.post("/api/images/{image_id}/accept")
    def accept(image_id: str, body: AcceptIn) -> Accepted:
        """Read and accept every chart of an image without showing it."""
        return accept_image(session.store, image_id, session.open(image_id), body.stacking)

    @app.get("/api/images/{image_id}/work")
    def works(image_id: str) -> list[str]:
        """The crops of an image that have saved work."""
        session.file(image_id)
        return session.store.panels(image_id)

    @app.get("/api/images/{image_id}/work/{panel}")
    def load(image_id: str, panel: str) -> Work | None:
        session.file(image_id)
        return session.store.load(image_id, panel)

    @app.put("/api/images/{image_id}/work/{panel}", response_model=Status)
    def save(image_id: str, panel: str, work: Work, base: str = "") -> Status | JSONResponse:
        """Saving works even if the image was deleted meanwhile, so nothing is lost."""
        session.known(image_id)
        try:
            session.store.save(image_id, panel, work, base)
        except ChangedElsewhere:
            return _error(409, "changed_elsewhere")
        except OSError:
            log.exception("could not save")
            return _error(500, "cannot_save")
        return session.store.status(image_id)

    @app.get("/api/images/{image_id}/export/{panel}", response_class=HTMLResponse)
    def export(image_id: str, panel: str, original: bool = True) -> Response:
        """The saved work as a file for someone else. Without `original`, no pixel of the image goes along."""
        session.known(image_id)
        work = session.store.load(image_id, panel)
        if work is None:
            return _error(404, "no_work")
        png = crop_png(load_image(session.file(image_id)), work.box) if original else None
        return HTMLResponse(build_html(work, png))

    @app.exception_handler(BadId)
    def bad_id(_request: Request, _exc: BadId) -> JSONResponse:
        return _error(422, "bad_request")

    if STATIC.exists():
        app.mount("/", StaticFiles(directory=STATIC, html=True))
    return app
