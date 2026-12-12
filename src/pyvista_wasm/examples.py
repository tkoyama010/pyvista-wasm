"""Example datasets for pyvista-wasm.

Provides download helpers for standard datasets, mirroring the
``pyvista.examples`` submodule API.
"""

from __future__ import annotations

import sys
import urllib.request
from pathlib import Path
from typing import TYPE_CHECKING

import numpy as np

from pyvista_wasm.mesh import Disc, Sphere
from pyvista_wasm.texture import Texture

if TYPE_CHECKING:
    from pyvista_wasm.mesh import PolyData

_PYVISTA_DATA_BASE = "https://raw.githubusercontent.com/pyvista/vtk-data/master/Data"
_GLTF_SAMPLE_BASE = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0"
_CACHE_DIR = Path.home() / ".pyvista_wasm" / "examples"


def _download_url(url: str, filename: str) -> Path:
    """Download a file from an arbitrary URL to the local cache.

    Parameters
    ----------
    url : str
        Full URL of the file to download.
    filename : str
        Local filename to save the file as inside the cache directory.

    Returns
    -------
    Path
        Local path to the downloaded file.

    """
    _CACHE_DIR.mkdir(parents=True, exist_ok=True)
    local = _CACHE_DIR / filename
    if not local.exists():
        if "pyodide" in sys.modules:
            _fetch_with_js(url, local)
        else:
            urllib.request.urlretrieve(url, local)  # noqa: S310
    return local


def _download_file(filename: str) -> Path:
    """Download a file from the PyVista vtk-data repository to a local cache.

    Parameters
    ----------
    filename : str
        Filename within the vtk-data ``Data/`` directory.

    Returns
    -------
    Path
        Local path to the downloaded file.

    """
    _CACHE_DIR.mkdir(parents=True, exist_ok=True)
    local = _CACHE_DIR / filename
    if not local.exists():
        url = f"{_PYVISTA_DATA_BASE}/{filename}"
        if "pyodide" in sys.modules:
            _fetch_with_js(url, local)
        else:
            urllib.request.urlretrieve(url, local)  # noqa: S310
    return local


def _fetch_with_js(url: str, local: Path) -> None:
    """Download a file using JavaScript XMLHttpRequest (Pyodide fallback).

    Parameters
    ----------
    url : str
        URL to download.
    local : Path
        Local path to save the file.

    """
    from js import Uint8Array, XMLHttpRequest  # noqa: PLC0415

    req = XMLHttpRequest.new()
    req.open("GET", url, False)  # noqa: FBT003
    req.responseType = "arraybuffer"
    req.send(None)
    if req.status != 200:  # noqa: PLR2004
        msg = f"Failed to download {url}: HTTP {req.status}"
        raise OSError(msg)
    js_array = Uint8Array.new(req.response)
    local.write_bytes(js_array.to_py().tobytes())


class CubeMap:
    """Cubemap texture holding six face image URLs.

    Parameters
    ----------
    posx : str
        URL of the positive-X face image.
    negx : str
        URL of the negative-X face image.
    posy : str
        URL of the positive-Y face image.
    negy : str
        URL of the negative-Y face image.
    posz : str
        URL of the positive-Z face image.
    negz : str
        URL of the negative-Z face image.

    Examples
    --------
    >>> from pyvista_wasm import examples
    >>> cubemap = examples.download_sky_box_cube_map()
    >>> type(cubemap)
    <class 'pyvista_wasm.examples.CubeMap'>

    """

    def __init__(  # noqa: PLR0913
        self,
        posx: str,
        negx: str,
        posy: str,
        negy: str,
        posz: str,
        negz: str,
    ) -> None:
        """Initialize a cubemap with six face URLs."""
        self.posx = posx
        self.negx = negx
        self.posy = posy
        self.negy = negy
        self.posz = posz
        self.negz = negz

    @property
    def face_urls(self) -> list[str]:
        """Return face URLs in the order [+X, -X, +Y, -Y, +Z, -Z]."""
        return [self.posx, self.negx, self.posy, self.negy, self.posz, self.negz]

    def to_skybox(self) -> CubeMap:
        """Return self for API compatibility with PyVista.

        Returns
        -------
        CubeMap
            This cubemap instance.

        Examples
        --------
        >>> from pyvista_wasm import examples
        >>> cubemap = examples.download_sky_box_cube_map()
        >>> skybox = cubemap.to_skybox()

        """
        return self


def download_trumpet() -> PolyData:
    """Download the trumpet dataset.

    Downloads ``trumpet.obj`` from the PyVista vtk-data repository and
    returns it as a :class:`~pyvista_wasm.PolyData` mesh, mirroring the
    ``pyvista.examples.download_trumpet`` API.

    Returns
    -------
    pyvista_wasm.PolyData
        The trumpet mesh.

    Examples
    --------
    >>> from pyvista_wasm import examples
    >>> mesh = examples.download_trumpet()  # doctest: +SKIP
    >>> type(mesh).__name__  # doctest: +SKIP
    '_OBJMesh'

    """
    from .readers import OBJReader  # noqa: PLC0415

    path = _download_file("trumpet.obj")
    return OBJReader(path).read()


def download_sky_box_cube_map() -> CubeMap:
    """Download the skybox cube map dataset.

    Downloads six face images of the sky box cubemap from the PyVista
    data repository and returns them as a :class:`CubeMap` object.

    Returns
    -------
    CubeMap
        Cubemap containing the six skybox face image URLs.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> cubemap = examples.download_sky_box_cube_map()
    >>> plotter = pv.Plotter()
    >>> plotter.set_environment_texture(cubemap)
    >>> mesh = pv.Sphere()
    >>> _ = plotter.add_mesh(mesh, color='white', pbr=True, metallic=0.8, roughness=0.1)
    >>> plotter.show()  # doctest: +SKIP

    """
    base = _PYVISTA_DATA_BASE
    return CubeMap(
        posx=f"{base}/skybox2-posx.jpg",
        negx=f"{base}/skybox2-negx.jpg",
        posy=f"{base}/skybox2-posy.jpg",
        negy=f"{base}/skybox2-negy.jpg",
        posz=f"{base}/skybox2-posz.jpg",
        negz=f"{base}/skybox2-negz.jpg",
    )


def download_masonry_texture() -> Texture:
    """Download the masonry texture dataset.

    Downloads a brick masonry image from the PyVista data repository
    and returns it as a :class:`~pyvista_wasm.texture.Texture` object.

    Returns
    -------
    Texture
        Texture wrapping the masonry image URL.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_masonry_texture()
    >>> surf = pv.Cylinder()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(surf, texture=texture)
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/masonry.bmp")


def download_damaged_helmet() -> PolyData:
    """Download the damaged helmet glTF example.

    Downloads ``DamagedHelmet.gltf`` from the KhronosGroup glTF-Sample-Models
    repository and returns it as a :class:`~pyvista_wasm.PolyData` mesh,
    mirroring the ``pyvista.examples.gltf.download_damaged_helmet`` API.

    Returns
    -------
    pyvista_wasm.PolyData
        The damaged helmet mesh.

    See Also
    --------
    :ref:`using-download-damaged-helmet`
        Interactive browser tutorial for glTF rendering.

    Examples
    --------
    >>> from pyvista_wasm import examples
    >>> mesh = examples.download_damaged_helmet()  # doctest: +SKIP
    >>> type(mesh).__name__  # doctest: +SKIP
    '_GLTFMesh'

    """
    from .readers import GLTFReader  # noqa: PLC0415

    url = f"{_GLTF_SAMPLE_BASE}/DamagedHelmet/glTF-Embedded/DamagedHelmet.gltf"
    path = _download_url(url, "DamagedHelmet.gltf")
    return GLTFReader(path, gltf_url=url).read()


def download_cad_model() -> PolyData:
    """Download the CAD model dataset.

    Downloads ``42400-IDGH.stl`` from the PyVista vtk-data repository and
    returns it as a :class:`~pyvista_wasm.PolyData` mesh, mirroring the
    ``pyvista.examples.download_cad_model`` API.

    Returns
    -------
    pyvista_wasm.PolyData
        The CAD model mesh.

    Examples
    --------
    >>> from pyvista_wasm import examples
    >>> mesh = examples.download_cad_model()  # doctest: +SKIP
    >>> type(mesh).__name__  # doctest: +SKIP
    '_STLMesh'

    """
    from .readers import STLReader  # noqa: PLC0415

    path = _download_file("42400-IDGH.stl")
    return STLReader(path).read()


def download_bunny() -> PolyData:
    """Download the Stanford Bunny dataset.

    Downloads ``bunny.ply`` from the PyVista vtk-data repository and
    returns it as a :class:`~pyvista_wasm.PolyData` mesh, mirroring the
    ``pyvista.examples.download_bunny`` API.

    The Stanford Bunny is a widely used 3D test model in computer graphics.

    Returns
    -------
    pyvista_wasm.PolyData
        The Stanford Bunny mesh.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> mesh = examples.download_bunny()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(mesh)
    >>> plotter.show()  # doctest: +SKIP

    """
    from .readers import PLYReader  # noqa: PLC0415

    path = _download_file("bunny.ply")
    return PLYReader(path).read()


def download_cow_head(*, load: bool = True) -> PolyData | Path:
    """Download the cow head dataset.

    Downloads ``cowHead.vtp`` from the PyVista vtk-data repository and
    returns it as a :class:`~pyvista_wasm.PolyData` mesh, mirroring the
    ``pyvista.examples.download_cow_head`` API.

    Parameters
    ----------
    load : bool, optional
        Load the dataset after downloading it. When ``False``, only the
        path to the downloaded ``.vtp`` file is returned.

    Returns
    -------
    pyvista_wasm.PolyData or Path
        The cow head mesh, or the path to the ``.vtp`` file when
        ``load=False``.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> mesh = examples.download_cow_head()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(mesh)
    >>> plotter.show()  # doctest: +SKIP

    """
    from .readers import XMLPolyDataReader  # noqa: PLC0415

    path = _download_file("cowHead.vtp")
    if not load:
        return path
    return XMLPolyDataReader(path).read()


def load_earth(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the planet Earth as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_earth`` API. The sphere is rotated
    180° around the Z axis to align the Prime Meridian correctly.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Earth sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.download_earth_surface`
        Download the Earth surface texture.
    :func:`~pyvista_wasm.examples.download_mars_surface`
        Download the Mars surface texture for comparison.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> earth = examples.load_earth()
    >>> isinstance(earth, pv.PolyData)
    True
    >>> earth.t_coords is not None
    True

    Render a textured Earth globe in the browser:

    >>> from pyvista_wasm import examples
    >>> earth = examples.load_earth()
    >>> texture = examples.download_earth_surface()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(earth, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_earth_surface() -> Texture:
    """Download the Earth planet surface texture.

    Returns the Earth surface image as a
    :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_earth_surface(texture=True)`` API.
    The texture is sourced from the `three-globe
    <https://github.com/vasturaj/three-globe>`_ sample assets.

    Returns
    -------
    Texture
        Texture wrapping the Earth surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Earth globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_earth`; the browser renderer generates
    the sphere UVs so the image wraps equirectangularly around the globe.
    This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Earth planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_earth_surface()
    >>> earth = examples.load_earth()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(earth, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")


def load_venus(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the planet Venus as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_venus`` API. The sphere is rotated
    180° around the Z axis to align the Prime Meridian correctly.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Venus sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_venus_surface`
        Download the Venus surface texture.
    :func:`~pyvista_wasm.examples.download_mars_surface`
        Download the Mars surface texture for comparison.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> venus = examples.load_venus()
    >>> isinstance(venus, pv.PolyData)
    True
    >>> venus.t_coords is not None
    True

    Render a Venus planet sphere in the browser:

    >>> from pyvista_wasm import examples
    >>> venus = examples.load_venus()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(venus)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_mars_surface() -> Texture:
    """Download the Mars planet surface texture.

    Returns the Mars surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_mars_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Mars surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Mars globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on a :class:`~pyvista_wasm.Sphere`;
    the browser renderer generates the sphere UVs so the image wraps
    equirectangularly around the globe. This is the wasm counterpart to
    PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Mars planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_mars_surface()
    >>> sphere = pv.Sphere(theta_resolution=120, phi_resolution=120)
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(sphere, texture=texture)
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/mars.jpg")


def download_venus_surface() -> Texture:
    """Download the Venus planet surface texture.

    Returns the Venus surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_venus_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Venus surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Venus globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_venus`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Venus planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_venus_surface()
    >>> venus = examples.load_venus()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(venus, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/venus_surface.jpg")


def load_uranus(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the planet Uranus as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_uranus`` API.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Uranus sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_uranus_surface`
        Download the Uranus surface texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> uranus = examples.load_uranus()
    >>> isinstance(uranus, pv.PolyData)
    True
    >>> uranus.t_coords is not None
    True

    Render a Uranus planet sphere in the browser:

    >>> from pyvista_wasm import examples
    >>> uranus = examples.load_uranus()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(uranus)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_uranus_surface() -> Texture:
    """Download the Uranus planet surface texture.

    Returns the Uranus surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_uranus_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Uranus surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Uranus globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_uranus`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Uranus planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_uranus_surface()
    >>> uranus = examples.load_uranus()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(uranus, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/uranus.jpg")


def load_moon(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the Moon as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_moon`` API. The sphere is rotated
    180° around the Z axis to align the Prime Meridian correctly.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Moon sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_moon_surface`
        Download the Moon surface texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> moon = examples.load_moon()
    >>> isinstance(moon, pv.PolyData)
    True
    >>> moon.t_coords is not None
    True

    Render the Moon in the browser:

    >>> from pyvista_wasm import examples
    >>> moon = examples.load_moon()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(moon)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_moon_surface() -> Texture:
    """Download the Moon surface texture.

    Returns the Moon surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_moon_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Moon surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Moon globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_moon`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Moon sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_moon_surface()
    >>> moon = examples.load_moon()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(moon, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/moon.jpg")


def load_jupiter(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the planet Jupiter as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_jupiter`` API.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Jupiter sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_jupiter_surface`
        Download the Jupiter surface texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> jupiter = examples.load_jupiter()
    >>> isinstance(jupiter, pv.PolyData)
    True
    >>> jupiter.t_coords is not None
    True

    Render a Jupiter planet sphere in the browser:

    >>> from pyvista_wasm import examples
    >>> jupiter = examples.load_jupiter()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(jupiter)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def load_pluto(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the dwarf planet Pluto as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_pluto`` API.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Pluto sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_pluto_surface`
        Download the Pluto surface texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> pluto = examples.load_pluto()
    >>> isinstance(pluto, pv.PolyData)
    True
    >>> pluto.t_coords is not None
    True

    Render a Pluto planet sphere in the browser:

    >>> from pyvista_wasm import examples
    >>> pluto = examples.load_pluto()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(pluto)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_pluto_surface() -> Texture:
    """Download the Pluto planet surface texture.

    Returns the Pluto surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_pluto_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Pluto surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Pluto globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_pluto`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Pluto planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_pluto_surface()
    >>> pluto = examples.load_pluto()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(pluto, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/pluto.jpg")


def load_saturn(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the planet Saturn as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_saturn`` API. The sphere is rotated
    180° around the Z axis to align the Prime Meridian correctly.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Saturn sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_saturn_rings`
        Load the planet Saturn's rings.
    :func:`~pyvista_wasm.examples.download_saturn_surface`
        Download the Saturn surface texture.
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> saturn = examples.load_saturn()
    >>> isinstance(saturn, pv.PolyData)
    True
    >>> saturn.t_coords is not None
    True

    Render a Saturn planet sphere in the browser:

    >>> from pyvista_wasm import examples
    >>> saturn = examples.load_saturn()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(saturn)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def load_saturn_rings(inner: float = 0.25, outer: float = 0.5, c_res: int = 6) -> PolyData:
    """Load the planet Saturn's rings.

    Arguments are passed on to :class:`~pyvista_wasm.Disc`, matching the
    ``pyvista.examples.planets.load_saturn_rings`` API. Texture coordinates
    are set so the ring texture maps radially from the inner to the outer
    radius.

    Parameters
    ----------
    inner : float, optional
        The inner radius. Default is 0.25.
    outer : float, optional
        The outer radius. Default is 0.5.
    c_res : int, optional
        The number of points in the circumferential direction. Default is 6.

    Returns
    -------
    PolyData
        Disc mesh with texture coordinates for Saturn's rings.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_saturn`
        Load the planet Saturn.
    :func:`~pyvista_wasm.examples.download_saturn_rings`
        Download the Saturn rings texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> rings = examples.load_saturn_rings()
    >>> isinstance(rings, pv.PolyData)
    True
    >>> rings.t_coords is not None
    True

    Render Saturn with its rings in the browser:

    >>> from pyvista_wasm import examples
    >>> saturn = examples.load_saturn()
    >>> rings = examples.load_saturn_rings()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(saturn)  # doctest: +SKIP
    >>> _ = plotter.add_mesh(rings)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    disc = Disc(inner=inner, outer=outer, c_res=c_res)
    disc.t_coords = np.zeros((disc.n_points, 2))
    radius = np.sqrt(disc.points[:, 0] ** 2 + disc.points[:, 1] ** 2)
    disc.t_coords[:, 0] = radius / np.max(radius)
    disc.t_coords[:, 1] = 0.0
    return disc


def download_saturn_surface() -> Texture:
    """Download the Saturn planet surface texture.

    Returns the Saturn surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_saturn_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Saturn surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Saturn globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_saturn`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Saturn planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_saturn_surface()
    >>> saturn = examples.load_saturn()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(saturn, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/saturn.jpg")


def download_saturn_rings() -> Texture:
    """Download the Saturn's rings texture.

    Returns the Saturn's rings image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_saturn_rings(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Saturn's rings image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render Saturn's rings, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_saturn_rings`; the disc's texture
    coordinates map the image radially from the inner to the outer radius.
    This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render Saturn's rings in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_saturn_rings()
    >>> rings = examples.load_saturn_rings()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(rings, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/saturn_ring_alpha.png")


def download_stars_sky_background() -> Texture:
    """Download the night sky stars texture.

    Returns the night sky stars image as a
    :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_stars_sky_background(texture=True)``
    API. Textures obtained from `tamaskis/planet3D-MATLAB
    <https://github.com/tamaskis/planet3D-MATLAB>`_.

    Returns
    -------
    Texture
        Texture wrapping the night sky stars image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a night sky background, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_earth`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a night sky stars texture in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_stars_sky_background()
    >>> earth = examples.load_earth()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(earth, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/planet3d-matlab/stars.jpg")


def download_milkyway_sky_background() -> Texture:
    """Download the sky texture of the Milky Way galaxy.

    Returns the Milky Way sky image as a
    :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_milkyway_sky_background(texture=True)``
    API. Textures obtained from `tamaskis/planet3D-MATLAB
    <https://github.com/tamaskis/planet3D-MATLAB>`_.

    Returns
    -------
    Texture
        Texture wrapping the Milky Way sky image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a Milky Way sky background, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_earth`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a Milky Way sky texture in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_milkyway_sky_background()
    >>> earth = examples.load_earth()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(earth, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/planet3d-matlab/milkyway.jpg")


def load_mercury(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the planet Mercury as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_mercury`` API.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Mercury sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_mercury_surface`
        Download the Mercury surface texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> mercury = examples.load_mercury()
    >>> isinstance(mercury, pv.PolyData)
    True
    >>> mercury.t_coords is not None
    True

    Render a Mercury planet sphere in the browser:

    >>> from pyvista_wasm import examples
    >>> mercury = examples.load_mercury()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(mercury)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_jupiter_surface() -> Texture:
    """Download the Jupiter planet surface texture.

    Returns the Jupiter surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_jupiter_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Jupiter surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Jupiter globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_jupiter`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Jupiter planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_jupiter_surface()
    >>> jupiter = examples.load_jupiter()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(jupiter, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/jupiter.jpg")


def download_mercury_surface() -> Texture:
    """Download the Mercury planet surface texture.

    Returns the Mercury surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_mercury_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Mercury surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Mercury globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_mercury`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Mercury planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_mercury_surface()
    >>> mercury = examples.load_mercury()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(mercury, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/mercury.jpg")


def load_sun(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the Sun as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_sun`` API. The sphere is rotated
    180° around the Z axis to align the Prime Meridian correctly.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Sun sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_sun_surface`
        Download the Sun surface texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> sun = examples.load_sun()
    >>> isinstance(sun, pv.PolyData)
    True
    >>> sun.t_coords is not None
    True

    Render the Sun in the browser:

    >>> from pyvista_wasm import examples
    >>> sun = examples.load_sun()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(sun)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_sun_surface() -> Texture:
    """Download the Sun surface texture.

    Returns the Sun surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_sun_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Sun surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Sun globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_sun`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Sun sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_sun_surface()
    >>> sun = examples.load_sun()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(sun, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/sun.jpg")


def load_neptune(
    radius: float = 1.0,
    lat_resolution: int = 50,
    lon_resolution: int = 100,
) -> PolyData:
    """Load the planet Neptune as a textured sphere.

    Creates a sphere mesh with texture coordinates, matching the
    ``pyvista.examples.planets.load_neptune`` API. The sphere is rotated
    180° around the Z axis to align the Prime Meridian correctly.

    Parameters
    ----------
    radius : float, optional
        Sphere radius. Default is 1.0.
    lat_resolution : int, optional
        Number of points in the latitude direction. Default is 50.
    lon_resolution : int, optional
        Number of points in the longitude direction. Default is 100.

    Returns
    -------
    PolyData
        Neptune sphere mesh with texture coordinates.

    See Also
    --------
    :func:`~pyvista_wasm.examples.load_earth`
        Load the planet Earth for comparison.
    :func:`~pyvista_wasm.examples.download_neptune_surface`
        Download the Neptune surface texture.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> neptune = examples.load_neptune()
    >>> isinstance(neptune, pv.PolyData)
    True
    >>> neptune.t_coords is not None
    True

    Render a Neptune planet sphere in the browser:

    >>> from pyvista_wasm import examples
    >>> neptune = examples.load_neptune()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(neptune)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Sphere(
        radius=radius,
        theta_resolution=lon_resolution,
        phi_resolution=lat_resolution,
        texture_coordinates=True,
    ).rotate_z(180)


def download_neptune_surface() -> Texture:
    """Download the Neptune planet surface texture.

    Returns the Neptune surface image from the PyVista ``solar_textures``
    dataset as a :class:`~pyvista_wasm.texture.Texture`, mirroring the
    ``pyvista.examples.planets.download_neptune_surface(texture=True)`` API.
    Textures are sourced from `Solar Textures
    <https://www.solarsystemscope.com/textures/>`_.

    Returns
    -------
    Texture
        Texture wrapping the Neptune surface image URL.

    Notes
    -----
    pyvista-wasm textures are URL-based, so no file is downloaded on the
    Python side — the returned :class:`~pyvista_wasm.texture.Texture` wraps
    the remote image URL and VTK.wasm samples it in the browser via WebGL.

    To render a textured Neptune globe, pass the texture directly to
    :meth:`~pyvista_wasm.Plotter.add_mesh` on the result of
    :func:`~pyvista_wasm.examples.load_neptune`; the browser renderer
    generates the sphere UVs so the image wraps equirectangularly around
    the globe. This is the wasm counterpart to PyVista's `create-planet
    <https://docs.pyvista.org/examples/99-advanced/planets.html>`_ example.

    Examples
    --------
    Render a textured Neptune planet sphere in the browser.

    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> texture = examples.download_neptune_surface()
    >>> neptune = examples.load_neptune()
    >>> plotter = pv.Plotter()
    >>> _ = plotter.add_mesh(neptune, texture=texture)  # doctest: +SKIP
    >>> plotter.show()  # doctest: +SKIP

    """
    return Texture(f"{_PYVISTA_DATA_BASE}/solar_textures/neptune.jpg")


def download_lucy() -> PolyData:
    """Download the Lucy Angel dataset.

    Downloads ``lucy.ply`` from the PyVista vtk-data repository and
    returns it as a :class:`~pyvista_wasm.PolyData` mesh, mirroring the
    ``pyvista.examples.download_lucy`` API.

    The Lucy Angel is a statue from The Stanford 3D Scanning Repository,
    decimated to approximately 100k triangles.

    Returns
    -------
    pyvista_wasm.PolyData
        The Lucy Angel mesh.

    Examples
    --------
    >>> import pyvista_wasm as pv
    >>> from pyvista_wasm import examples
    >>> dataset = examples.download_lucy()
    >>> flame_light = pv.Light(
    ...     color=[0.886, 0.345, 0.133],
    ...     position=[716, -29, 1000],
    ...     intensity=5.0,
    ...     positional=True,
    ...     cone_angle=90,
    ...     attenuation_values=(0.001, 0.005, 0),
    ... )
    >>> scene_light = pv.Light(intensity=0.5)
    >>> pl = pv.Plotter(lighting=None)
    >>> _ = pl.add_mesh(dataset, smooth_shading=True)
    >>> pl.add_light(flame_light)
    >>> pl.add_light(scene_light)
    >>> pl.background_color = "black"
    >>> pl.view_xz()
    >>> pl.show()  # doctest: +SKIP

    """
    from .readers import PLYReader  # noqa: PLC0415

    path = _download_file("lucy.ply")
    return PLYReader(path).read()
