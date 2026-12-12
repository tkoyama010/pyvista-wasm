/**
 * Pyvista-wasm renderer — reads scene configuration from JSON and creates
 * VTK.wasm objects.
 *
 * In JupyterLite, `_generate_render_js()` sets `__pvwasmSceneData` and
 * `__pvwasmContainer` before evaluating this code. In standalone HTML,
 * the scene data is read from the DOM.
 *
 * VTK.wasm uses an async initialisation model: the wasm namespace must be
 * created via `vtkWASM.createNamespace()` or the `vtkReady` promise before
 * any VTK objects can be constructed.
 *
 * IMPORTANT: VTK.wasm getter methods (getProperty, getActiveCamera,
 * getOutputPort, getPoints, getPolys, getPointData, getData,
 * getOutputData, etc.) all return Promises and must be awaited.
 */

const PointStride = 3;
const Xoffset = 0;
const Yoffset = 1;
const Zoffset = 2;
const FadeOutMs = 500;

/**
 * Inject scoped CSS for the loading overlay into the document head.
 *
 * The rules are scoped by the `.pv-loading-overlay` class prefix so they
 * do not interfere with the host page. The stylesheet is inserted at most
 * once thanks to the `data-pv-overlay-styles` sentinel attribute.
 */
function injectOverlayStyles(): void {
  if (document.querySelector("style[data-pv-overlay-styles]")) {
    return;
  }
  const style = document.createElement("style");
  style.setAttribute("data-pv-overlay-styles", "");
  style.textContent = [
    ".pv-loading-overlay {",
    "  position: absolute; inset: 0;",
    "  display: flex; align-items: center; justify-content: center;",
    "  background: rgba(24, 26, 31, 0.88); z-index: 100;",
    "  transition: opacity 0.5s ease;",
    "}",
    ".pv-loading-overlay .pv-spinner {",
    "  width: 48px; height: 48px;",
    "  border: 4px solid rgba(255,255,255,0.15);",
    "  border-top-color: #58a6ff; border-radius: 50%;",
    "  animation: pv-spin 0.8s linear infinite;",
    "}",
    "@keyframes pv-spin { to { transform: rotate(360deg); } }",
    ".pv-loading-overlay .pv-msg {",
    "  margin: 12px 0 0; color: #c9d1d9;",
    "  font: 14px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',",
    "    Helvetica,Arial,sans-serif;",
    "  text-align: center; max-width: 360px;",
    "}",
    ".pv-loading-overlay .pv-error-icon {",
    "  font-size: 36px; color: #f85149;",
    "}",
    ".pv-loading-overlay .pv-error-msg {",
    "  margin: 12px 0 0; color: #f85149;",
    "  font: 14px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',",
    "    Helvetica,Arial,sans-serif;",
    "  text-align: center; max-width: 360px;",
    "}",
  ].join("\n");
  document.head.append(style);
}

/**
 * Create a loading overlay element and append it to the given container.
 *
 * The overlay shows a CSS spinner and a status message while the
 * VTK.wasm scene is being initialised and built.
 * @param container - The DOM element to overlay.
 * @param message - Initial status text shown below the spinner.
 * @returns The overlay element for later manipulation.
 */
function createLoadingOverlay(
  container: HTMLElement,
  message: string,
): HTMLDivElement {
  injectOverlayStyles();

  const overlay = document.createElement("div");
  overlay.className = "pv-loading-overlay";

  const spinner = document.createElement("div");
  spinner.className = "pv-spinner";

  const msg = document.createElement("p");
  msg.className = "pv-msg";
  msg.textContent = message;

  const wrap = document.createElement("div");
  wrap.style.display = "flex";
  wrap.style.flexDirection = "column";
  wrap.style.alignItems = "center";
  wrap.append(spinner, msg);

  overlay.append(wrap);
  container.append(overlay);
  return overlay;
}

/**
 * Update the status text displayed on a loading overlay.
 * @param overlay - The overlay element returned by {@link createLoadingOverlay}.
 * @param text - The new status message.
 */
function setOverlayMessage(overlay: HTMLDivElement, text: string): void {
  const msg = overlay.querySelector<HTMLElement>(".pv-msg");
  if (msg) {
    msg.textContent = text;
  }
}

/**
 * Fade the overlay out and remove it from the DOM once the transition ends.
 * @param overlay - The overlay element to dismiss.
 */
function dismissOverlay(overlay: HTMLDivElement): void {
  overlay.style.opacity = "0";
  setTimeout(() => {
    overlay.remove();
  }, FadeOutMs);
}

/**
 * Replace the spinner with an error icon and message, keeping the
 * overlay visible so the user can read the problem description.
 * @param overlay - The overlay element to update.
 * @param errorMessage - A user-friendly description of the failure.
 */
function showOverlayError(overlay: HTMLDivElement, errorMessage: string): void {
  const wrap = overlay.firstElementChild;
  if (!wrap) {
    return;
  }
  wrap.innerHTML = "";

  const icon = document.createElement("span");
  icon.className = "pv-error-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "\u26A0";

  const msg = document.createElement("p");
  msg.className = "pv-error-msg";
  msg.textContent = errorMessage;

  wrap.append(icon, msg);
}

/**
 * Access a typed array element, returning 0 for out-of-bounds.
 * @param array
 * @param index
 * @returns The element at `index`, or 0 if out of bounds.
 */
function at(array: Float32Array | Uint32Array, index: number): number {
  return array[index] ?? 0;
}

/** Wraps either a VTK algorithm (filter/source) or raw PolyData. */
type SourceResult =
  | { output: VtkAlgorithm; isFilter: true }
  | { output: VtkPolyData; isFilter: false };

/**
 * Resolve a {@link SourceResult} to its underlying PolyData.
 * @param sourceResult
 * @returns The underlying {@link VtkPolyData} from the source or filter output.
 */
async function getPolyData(sourceResult: SourceResult): Promise<VtkPolyData> {
  if (sourceResult.isFilter) {
    await sourceResult.output.update();
    // vtk-wasm permits GetOutput (vtkPolyDataAlgorithm) but not
    // GetOutputData on the source filters used here.
    return sourceResult.output.getOutput();
  }

  return sourceResult.output;
}

/**
 * Wire `filter`'s input to the output of `sourceResult`.
 * @param filter
 * @param sourceResult
 */
async function connectInput(
  filter: VtkAlgorithm,
  sourceResult: SourceResult,
): Promise<void> {
  await (sourceResult.isFilter
    ? filter.setInputConnection(await sourceResult.output.getOutputPort())
    : filter.setInputData(sourceResult.output));
}

/**
 * Resolve the container element that will hold the VTK canvas.
 *
 * In JupyterLite the container is provided via `__pvwasmContainer`.
 * In standalone HTML it is looked up by the `containerId` from the
 * scene data embedded in a `<script id="scene-data">` element.
 * @returns The container element and the parsed scene data.
 */
function resolveContainerAndScene(): {
  container: HTMLElement;
  sceneData: SceneData;
} {
  const rawSceneJson =
    document.querySelector("#scene-data")?.textContent ?? "{}";
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  const parsedSceneData = JSON.parse(rawSceneJson) as SceneData;
  const sceneData: SceneData =
    typeof __pvwasmSceneData === "undefined"
      ? parsedSceneData
      : __pvwasmSceneData;
  const container: HTMLElement =
    typeof __pvwasmContainer === "undefined"
      ? (document.querySelector<HTMLElement>(
          `#${CSS.escape(sceneData.containerId)}`,
        ) ?? document.createElement("div"))
      : __pvwasmContainer;

  container.style.minHeight ||= "400px";

  return { container, sceneData };
}

/**
 * Main entry point — initialise VTK.wasm and build the scene.
 *
 * Receives a pre-created loading overlay so that the user sees
 * feedback even while the WASM binary is still being downloaded.
 * The overlay message is updated as the scene progresses through
 * initialisation → actor setup → rendering.  On success it fades
 * out; on failure it shows an error message.
 * @param vtk - The initialised VTK.wasm namespace.
 * @param overlay - The loading overlay element to update / dismiss.
 * @param container - The DOM element that holds the canvas.
 * @param sceneData - The parsed scene configuration.
 */
async function buildScene(
  vtk: VtkWasmNamespace,
  overlay: HTMLDivElement,
  container: HTMLElement,
  sceneData: SceneData,
): Promise<void> {
  try {
    setOverlayMessage(overlay, "Generating 3D Model\u2026");

    const bg = sceneData.background;

    const renderer = vtk.vtkRenderer();
    renderer.setBackground(bg[0], bg[1], bg[2]);

    const bbox = container.getBoundingClientRect();
    const canvasId = `${sceneData.containerId}-canvas`;
    const canvas = document.createElement("canvas");
    canvas.id = canvasId;
    canvas.width = bbox.width || DefaultCanvasWidth;
    canvas.height = bbox.height || DefaultCanvasHeight;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.tabIndex = -1;
    canvas.addEventListener("click", () => {
      canvas.focus();
    });
    container.append(canvas);

    const canvasSelector = `#${CSS.escape(canvasId)}`;
    const renderWindow = vtk.vtkRenderWindow({ canvasSelector });
    renderWindow.addRenderer(renderer);

    if (sceneData.lightingMode === null && sceneData.lights.length === 0) {
      renderer.removeAllLights();
      renderer.setAutomaticLightCreation(0);
    } else {
      setupLights(vtk, sceneData.lights, renderer);
    }

    for (const [index, actorConfig] of sceneData.actors.entries()) {
      await setupActor(vtk, actorConfig, index, renderer); // eslint-disable-line no-await-in-loop -- VTK.wasm requires sequential await
    }

    if (sceneData.textActors) {
      for (const textConfig of sceneData.textActors) {
        setupTextActor(textConfig, container);
      }
    }

    if (sceneData.charts && sceneData.charts.length > 0) {
      setupCharts(sceneData.charts, container);
    }

    if (sceneData.grid) {
      setupGrid(sceneData.grid, sceneData.camera, container);
    }

    renderer.resetCamera();
    if (sceneData.camera) {
      await setupCamera(renderer, sceneData.camera);
    }

    const interactor = vtk.vtkRenderWindowInteractor({
      canvasSelector,
      renderWindow,
    });
    await interactor.interactorStyle.setCurrentStyleToTrackballCamera();

    renderWindow.render();
    await interactor.start();

    dismissOverlay(overlay);
  } catch (error: unknown) {
    const msg =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred while rendering the scene.";
    showOverlayError(overlay, msg);
  }
}

/** Default perspective view angle in degrees (VTK default). */
const DefaultViewAngle = 30;

/** Subtract two 3-vectors. */
function sub(a: number[], b: number[]): [number, number, number] {
  return [
    (a[0] ?? 0) - (b[0] ?? 0),
    (a[1] ?? 0) - (b[1] ?? 0),
    (a[2] ?? 0) - (b[2] ?? 0),
  ];
}

/** Dot product of two 3-vectors. */
function dot(a: number[], b: number[]): number {
  return (
    (a[0] ?? 0) * (b[0] ?? 0) +
    (a[1] ?? 0) * (b[1] ?? 0) +
    (a[2] ?? 0) * (b[2] ?? 0)
  );
}

/** Cross product of two 3-vectors. */
function cross(a: number[], b: number[]): [number, number, number] {
  return [
    (a[1] ?? 0) * (b[2] ?? 0) - (a[2] ?? 0) * (b[1] ?? 0),
    (a[2] ?? 0) * (b[0] ?? 0) - (a[0] ?? 0) * (b[2] ?? 0),
    (a[0] ?? 0) * (b[1] ?? 0) - (a[1] ?? 0) * (b[0] ?? 0),
  ];
}

/** Normalize a 3-vector. */
function normalize(v: number[]): [number, number, number] {
  const length = Math.hypot(v[0] ?? 0, v[1] ?? 0, v[2] ?? 0);
  return length === 0
    ? [0, 0, 0]
    : [(v[0] ?? 0) / length, (v[1] ?? 0) / length, (v[2] ?? 0) / length];
}

/**
 * Draw a bounds grid (VTK::RenderingGridAxes mapping) as a 2D overlay.
 *
 * The three back faces of the bounds box are projected with the scene
 * camera and drawn with the canvas API; the wasm binary does not
 * register the vtkGridAxes actor classes. Without an explicit camera
 * configuration the projected parameters are unknown, so the grid is
 * skipped with a console note.
 * @param config - Grid configuration from the scene data.
 * @param cameraConfig - The scene camera, required for projection.
 * @param containerElement - The DOM element that holds the VTK canvas.
 */
function setupGrid(
  config: GridConfig,
  cameraConfig: CameraConfig | undefined,
  containerElement: HTMLElement,
): void {
  const canvas = document.createElement("canvas");
  canvas.width = containerElement.clientWidth || DefaultCanvasWidth;
  canvas.height = containerElement.clientHeight || DefaultCanvasHeight;
  canvas.style.position = "absolute";
  canvas.style.inset = "0";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "8";
  containerElement.append(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }
  if (!(cameraConfig?.position && cameraConfig.focalPoint)) {
    console.info(
      "show_grid needs an explicit camera (plotter.camera = ...); skipping grid.",
    );
    return;
  }

  const [xmin, xmax, ymin, ymax, zmin, zmax] = config.bounds;
  const cam = {
    position: cameraConfig.position,
    focal: cameraConfig.focalPoint,
    up: cameraConfig.viewUp ?? [0, 1, 0],
    viewAngle: cameraConfig.viewAngle ?? DefaultViewAngle,
  };
  const aspect = canvas.width / canvas.height;
  ctx.strokeStyle = config.color ?? "#888";
  ctx.lineWidth = 1;

  const project = (p: [number, number, number]): [number, number] => {
    const forward = normalize(sub(cam.focal, cam.position));
    const right = normalize(cross(forward, cam.up));
    const up2 = cross(right, forward);
    const d = sub(p, cam.position);
    const z = dot(d, forward);
    const tanHalf = Math.tan((cam.viewAngle * Math.PI) / 360);
    const ndcX = dot(d, right) / (z * tanHalf * aspect);
    const ndcY = dot(d, up2) / (z * tanHalf);
    return [
      (ndcX * 0.5 + 0.5) * canvas.width,
      (1 - (ndcY * 0.5 + 0.5)) * canvas.height,
    ];
  };

  // Choose, per axis, the face plane away from the camera
  const Faces = 8; // grid divisions per face edge
  const planeAt = (axis: 0 | 1 | 2): number =>
    cam.position[axis] > (axis === 0 ? xmax : axis === 1 ? ymax : zmax)
      ? axis === 0
        ? xmin
        : axis === 1
          ? ymin
          : zmin
      : axis === 0
        ? xmax
        : axis === 1
          ? ymax
          : zmax;

  for (const axis of [0, 1, 2] as const) {
    const plane = planeAt(axis);
    const others = ([0, 1, 2] as const).filter((a) => a !== axis);
    const lo: [number, number, number] = [xmin, ymin, zmin];
    const hi: [number, number, number] = [xmax, ymax, zmax];
    for (let i = 0; i <= Faces; i++) {
      const t = i / Faces;
      ctx.beginPath();
      const other0 = others[0] ?? 0;
      const other1 = others[1] ?? 1;
      const uMin: [number, number] = [lo[other0], lo[other1]];
      const uMax: [number, number] = [hi[other0], hi[other1]];
      const linePoint = (
        other: 0 | 1,
        value: number,
      ): [number, number, number] => {
        const p: [number, number, number] = [0, 0, 0];
        p[axis] = plane;
        p[other === 0 ? other0 : other1] = value;
        return p;
      };
      const aValue = uMin[0] + (uMax[0] - uMin[0]) * t;
      const bValue = uMin[1] + (uMax[1] - uMin[1]) * t;
      const start = project(linePoint(0, aValue));
      const end = project(linePoint(0, uMax[0]));
      const start2 = project(linePoint(1, bValue));
      const end2 = project(linePoint(1, uMax[1]));
      ctx.moveTo(start[0], start[1]);
      ctx.lineTo(end[0], end[1]);
      ctx.moveTo(start2[0], start2[1]);
      ctx.lineTo(end2[0], end2[1]);
      ctx.stroke();
    }
  }
}

/** Default canvas size when the container is not laid out yet. */
const DefaultCanvasWidth = 600;
const DefaultCanvasHeight = 400;

/**
 * Bootstrap the renderer: show the overlay immediately, then wait
 * for VTK.wasm to become available before building the scene.
 */
const {
  container: pvContainer,
  sceneData: pvSceneData,
}: { container: HTMLElement; sceneData: SceneData } =
  resolveContainerAndScene();
const pvOverlay: HTMLDivElement = createLoadingOverlay(
  pvContainer,
  "Initializing WASM Environment\u2026",
);

/**
 * Probe WebGL2 support on a scratch canvas.
 *
 * vtk-wasm requires a WebGL2 context. On some systems (notably
 * Chromium on Linux with GPU driver/GBM problems) context creation
 * fails and the canvas would stay blank with no visible error.
 * Detecting this up front lets us show an actionable message instead.
 * @returns True if a WebGL2 context can be created.
 */
function isWebGl2Available(): boolean {
  const probe = document.createElement("canvas");
  return probe.getContext("webgl2") !== null;
}

if (!isWebGl2Available()) {
  showOverlayError(
    pvOverlay,
    "WebGL2 is not available in this browser, so 3D rendering cannot start. " +
      "In Chromium on Linux, enable hardware acceleration " +
      "(Settings > System > Use hardware acceleration when available), " +
      "check chrome://gpu for WebGL2 status, and update your GPU drivers. " +
      "As a fallback, launch Chromium with --use-gl=angle " +
      "--use-angle=swiftshader for software rendering.",
  );
} else if (typeof vtkReady !== "undefined") {
  void vtkReady.then((vtk) =>
    buildScene(vtk, pvOverlay, pvContainer, pvSceneData),
  ); // eslint-disable-line unicorn/prefer-top-level-await
} else if (typeof vtkWASM !== "undefined") {
  void vtkWASM
    .createNamespace(undefined, pvSceneData.wasmConfig)
    .then((vtk) => buildScene(vtk, pvOverlay, pvContainer, pvSceneData)); // eslint-disable-line unicorn/prefer-top-level-await
}

/**
 * Add custom lights to the renderer, replacing the defaults.
 * @param vtk
 * @param lightsConfig
 * @param ren
 * @returns Nothing; mutates the renderer in place.
 */
function setupLights(
  vtk: VtkWasmNamespace,
  lightsConfig: LightConfig[],
  ren: VtkRenderer,
): void {
  if (lightsConfig.length === 0) {
    return;
  }

  ren.removeAllLights();
  ren.setAutomaticLightCreation(0);
  for (const cfg of lightsConfig) {
    const light = vtk.vtkLight();
    const typeMap: Record<string, string> = {
      scene: "setLightTypeToSceneLight",
      camera: "setLightTypeToCameraLight",
      head: "setLightTypeToHeadLight",
    };
    const setter = typeMap[cfg.type] ?? "setLightTypeToSceneLight";
    const setterFunction = light[setter];
    if (typeof setterFunction === "function") {
      (setterFunction as () => void).call(light);
    }

    light.setPosition(cfg.position[0], cfg.position[1], cfg.position[2]);
    light.setFocalPoint(
      cfg.focalPoint[0],
      cfg.focalPoint[1],
      cfg.focalPoint[2],
    );
    light.setColor(cfg.color[0], cfg.color[1], cfg.color[2]);
    light.setIntensity(cfg.intensity);
    light.setPositional(cfg.positional ? 1 : 0);
    light.setConeAngle(cfg.coneAngle);
    light.setExponent(cfg.coneFalloff);
    light.setAttenuationValues(
      cfg.attenuationValues[0],
      cfg.attenuationValues[1],
      cfg.attenuationValues[2],
    );
    ren.addLight(light);
  }
}

/**
 * Dispatch to the appropriate source factory based on `cfg.type`.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} for the configured source type, or `undefined` if unknown.
 */
function createSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult | undefined {
  switch (cfg.type) {
    case "sphere": {
      return createSphereSource(vtk, cfg);
    }

    case "cone": {
      return createConeSource(vtk, cfg);
    }

    case "cube": {
      return createCubeSource(vtk, cfg);
    }

    case "cylinder": {
      return createCylinderSource(vtk, cfg);
    }

    case "disk": {
      return createDiskSource(vtk, cfg);
    }

    case "circle": {
      return createCircleSource(vtk, cfg);
    }

    case "arrow": {
      return createArrowSource(vtk, cfg);
    }

    case "line": {
      return createLineSource(vtk, cfg);
    }

    case "plane": {
      return createPlaneSource(vtk, cfg);
    }

    case "points": {
      return;
    }

    default: {
      return;
    }
  }
}

/**
 * Create a sphere source.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the sphere source.
 */
function createSphereSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const source = vtk.vtkSphereSource({
    center: cfg.center,
    radius: cfg.radius,
    thetaResolution: cfg.thetaResolution,
    phiResolution: cfg.phiResolution,
  });
  return { output: source, isFilter: true };
}

/**
 * Create a cone source.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the cone source filter.
 */
function createConeSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const source = vtk.vtkConeSource({
    height: cfg.height,
    radius: cfg.radius,
    resolution: cfg.resolution,
  });
  return { output: source, isFilter: true };
}

/**
 * Create a cube source.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the cube source.
 */
function createCubeSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const source = vtk.vtkCubeSource({
    xLength: cfg.xLength,
    yLength: cfg.yLength,
    zLength: cfg.zLength,
  });
  return { output: source, isFilter: true };
}

/**
 * Create a cylinder source.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the cylinder source filter.
 */
function createCylinderSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const source = vtk.vtkCylinderSource({
    height: cfg.height,
    radius: cfg.radius,
    resolution: cfg.resolution,
  });
  return { output: source, isFilter: true };
}

/**
 * Create a disk source, falling back to empty PolyData if unavailable.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the disk source or empty PolyData fallback.
 */
function createDiskSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const diskFactory = vtk.vtkDiskSource;
  const RadialResolution = 1;
  const source = diskFactory
    ? diskFactory({
        innerRadius: cfg.innerRadius,
        outerRadius: cfg.outerRadius,
        radialResolution: RadialResolution,
        circumferentialResolution: cfg.resolution,
      })
    : undefined;
  return source
    ? { output: source, isFilter: true }
    : { output: vtk.vtkPolyData(), isFilter: false };
}

/**
 * Create a circle source (disk with `innerRadius=0`).
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the disk source configured as a circle.
 */
function createCircleSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const DefaultCircleRadius = 1;
  const DefaultCircleResolution = 50;
  return createDiskSource(vtk, {
    type: "disk",
    innerRadius: 0,
    outerRadius: cfg.radius ?? DefaultCircleRadius,
    resolution: cfg.resolution ?? DefaultCircleResolution,
  });
}

/**
 * Create an arrow source.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the arrow source filter.
 */
function createArrowSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const source = vtk.vtkArrowSource({
    tipLength: cfg.tipLength,
    tipRadius: cfg.tipRadius,
    shaftRadius: cfg.shaftRadius,
  });
  return { output: source, isFilter: true };
}

/**
 * Create a line source between two points.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the line source filter.
 */
function createLineSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const source = vtk.vtkLineSource({
    point1: cfg.point1,
    point2: cfg.point2,
  });
  return { output: source, isFilter: true };
}

/**
 * Create a plane source with optional normal.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the plane source filter.
 */
function createPlaneSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): SourceResult {
  const source = vtk.vtkPlaneSource({
    origin: cfg.origin,
  });
  if (cfg.normal) {
    source.setNormal?.(cfg.normal[0], cfg.normal[1], cfg.normal[2]);
  }

  return { output: source, isFilter: true };
}

/**
 * Create PolyData from raw point and polygon arrays.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the constructed mesh PolyData.
 */
async function createMeshSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): Promise<SourceResult> {
  const polydata = vtk.vtkPolyData();
  const PointsComponents = 3;
  const pointsFloatArray = vtk.vtkFloatArray({
    numberOfComponents: PointsComponents,
  });
  await pointsFloatArray.setArray(Float32Array.from(cfg.points ?? []));
  const vtkPts = vtk.vtkPoints();
  await vtkPts.setData(pointsFloatArray);
  await polydata.setPoints(vtkPts);
  if (cfg.polys && cfg.polys.length > 0) {
    const legacyPolys = cfg.polys;
    const offsetsList: number[] = [0];
    const connectivityList: number[] = [];
    let i = 0;
    while (i < legacyPolys.length) {
      const count = legacyPolys[i] ?? 0;
      for (let j = 1; j <= count; j++) {
        connectivityList.push(legacyPolys[i + j] ?? 0);
      }

      offsetsList.push(connectivityList.length);
      i += count + 1;
    }

    const ComponentsOne = 1;
    const offsetsArray = vtk.vtkIntArray({ numberOfComponents: ComponentsOne });
    await offsetsArray.setArray(Int32Array.from(offsetsList));
    const connectivityArray = vtk.vtkIntArray({
      numberOfComponents: ComponentsOne,
    });
    await connectivityArray.setArray(Int32Array.from(connectivityList));
    const cellArray = vtk.vtkCellArray();
    await cellArray.setData(offsetsArray, connectivityArray);
    await polydata.setPolys(cellArray);
  }
  if (cfg.lines && cfg.lines.length > 0) {
    const lineOffsets: number[] = [0];
    const lineConnectivity: number[] = [];
    let li = 0;
    const legacyLines = cfg.lines;
    while (li < legacyLines.length) {
      const count = legacyLines[li] ?? 0;
      for (let j = 1; j <= count; j++) {
        lineConnectivity.push(legacyLines[li + j] ?? 0);
      }
      lineOffsets.push(lineConnectivity.length);
      li += count + 1;
    }
    const ComponentsOne = 1;
    const lineOffsetsArray = vtk.vtkIntArray({
      numberOfComponents: ComponentsOne,
    });
    await lineOffsetsArray.setArray(Int32Array.from(lineOffsets));
    const lineConnectivityArray = vtk.vtkIntArray({
      numberOfComponents: ComponentsOne,
    });
    await lineConnectivityArray.setArray(Int32Array.from(lineConnectivity));
    const lineCellArray = vtk.vtkCellArray();
    await lineCellArray.setData(lineOffsetsArray, lineConnectivityArray);
    await polydata.setLines(lineCellArray);
  }

  return { output: polydata, isFilter: false };
}

/**
 * Create a point cloud PolyData from raw point arrays.
 * @param vtk
 * @param cfg
 * @returns A {@link SourceResult} wrapping the point cloud PolyData.
 */
async function createPointsSource(
  vtk: VtkWasmNamespace,
  cfg: SourceConfig,
): Promise<SourceResult> {
  const polydata = vtk.vtkPolyData();
  const PointsComponents = 3;
  const pointsFloatArray = vtk.vtkFloatArray({
    numberOfComponents: PointsComponents,
  });
  await pointsFloatArray.setArray(Float32Array.from(cfg.points ?? []));
  const vtkPts = vtk.vtkPoints();
  await vtkPts.setData(pointsFloatArray);
  await polydata.setPoints(vtkPts);
  return { output: polydata, isFilter: false };
}

/**
 * Inject per-point scalar/vector data arrays into PolyData.
 * @param vtk
 * @param polydata
 * @param pointDataArrays
 */
async function injectPointData(
  vtk: VtkWasmNamespace,
  polydata: VtkPolyData,
  pointDataArrays: PointDataArray[] | undefined,
): Promise<void> {
  if (!pointDataArrays) {
    return;
  }

  const pd = await polydata.getPointData();
  for (const array of pointDataArrays) {
    const dataArray = vtk.vtkFloatArray({
      numberOfComponents: array.numberOfComponents,
      name: array.name,
    });
    await dataArray.setArray(Float32Array.from(array.values)); // eslint-disable-line no-await-in-loop -- VTK.wasm requires sequential await
    pd.addArray(dataArray);
  }
}

/**
 * Inject 2-component texture coordinates into PolyData.
 * @param vtk
 * @param polydata
 * @param tCoords
 */
async function injectTcoords(
  vtk: VtkWasmNamespace,
  polydata: VtkPolyData,
  tCoords: number[] | undefined,
): Promise<void> {
  if (!tCoords) {
    return;
  }

  const TcoordsComponents = 2;
  const tcArray = vtk.vtkFloatArray({
    numberOfComponents: TcoordsComponents,
    name: "TextureCoordinates",
  });
  await tcArray.setArray(Float32Array.from(tCoords));
  const pointData = await polydata.getPointData();
  pointData.setTCoords(tcArray);
}

/**
 * Generate equirectangular texture coordinates for a sphere from its points.
 *
 * ``vtkSphereSource`` in the mirrored vtk-wasm binary does not expose
 * ``SetGenerateTCoords``, so UVs are derived from point positions:
 * ``u = atan2(y, x) / 2π + 0.5`` (longitude), ``v = asin(z/r) / π + 0.5``
 * (latitude). Poles collapse to ``v`` 0/1, matching the wrap PyVista uses
 * for planet textures.
 * @param vtk
 * @param polydata
 */
async function generateSphereTcoords(
  vtk: VtkWasmNamespace,
  polydata: VtkPolyData,
): Promise<void> {
  const pts = await polydata.getPoints();
  const n = await pts.getNumberOfPoints();
  const HalfUnit = 0.5;
  const uvs: number[] = [];
  for (let i = 0; i < n; i++) {
    // eslint-disable-next-line no-await-in-loop -- VTK.wasm getter returns a Promise
    const p = (await pts.getPoint(i)) as [number, number, number] | number[];
    const x = Array.isArray(p) ? p[0] : 0;
    const y = Array.isArray(p) ? p[1] : 0;
    const z = Array.isArray(p) ? p[2] : 0;
    const r = Math.hypot(x, y, z) || 1;
    const u = Math.atan2(y, x) / (2 * Math.PI) + HalfUnit;
    const v = Math.asin(Math.max(-1, Math.min(1, z / r))) / Math.PI + HalfUnit;
    uvs.push(u, v);
  }
  await injectTcoords(vtk, polydata, uvs);
}

/**
 * Optionally insert a normals-computation filter between source and mapper.
 * @param vtk
 * @param sourceResult
 * @param normalsConfig
 * @returns The original {@link SourceResult} if no normals config, otherwise a new one.
 */
async function setupNormals(
  vtk: VtkWasmNamespace,
  sourceResult: SourceResult,
  normalsConfig: NormalsConfig | undefined,
): Promise<SourceResult> {
  if (!normalsConfig) {
    return sourceResult;
  }

  const normals = vtk.vtkPolyDataNormals();
  normals.setComputePointNormals?.(normalsConfig.computePointNormals ? 1 : 0);
  normals.setComputeCellNormals?.(normalsConfig.computeCellNormals ? 1 : 0);
  await connectInput(normals, sourceResult);
  await normals.update();
  return { output: normals, isFilter: true };
}

/**
 * Apply physically-based rendering properties to an actor.
 * @param actor
 * @param pbr
 */
async function applyPbr(
  actor: VtkActor,
  pbr: PbrConfig | undefined,
): Promise<void> {
  if (!pbr) {
    return;
  }
  const AmbientValue = 0.1;
  const SpecularBase = 0.75;
  const SpecularOffset = 0.25;
  const SpecularPowerBase = 100;
  const SpecularPowerMin = 1;
  const DiffuseBase = 0.65;
  const DiffuseVariance = 0.35;
  const prop = await actor.getProperty();
  prop.setInterpolationToPhong();
  const m = pbr.metallic;
  const r = pbr.roughness;
  prop.setMetallic(m);
  prop.setRoughness(r);
  prop.setAmbient(AmbientValue);
  prop.setSpecular(SpecularBase * m + SpecularOffset);
  prop.setSpecularPower(
    Math.max(SpecularPowerMin, SpecularPowerBase * (1 - r)),
  );
  prop.setDiffuse(DiffuseBase + DiffuseVariance * (1 - m));
}

/**
 * Load an image from a URL for use as a texture.
 *
 * CORS is enabled so the decoded pixels can be sampled by WebGL.
 * @param url
 */
function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = (): void => resolve(img);
    img.onerror = (): void =>
      reject(new Error(`Failed to load texture image: ${url}`));
    img.src = url;
  });
}

/**
 * Load the texture image from {@link TextureConfig} and attach it to the actor.
 *
 * The mirrored vtk-wasm binary does not expose ``vtkTexture.SetImage`` or
 * ``vtkActor.AddTexture`` (see #581); it does expose
 * ``vtkImageAlgorithm.SetInputData`` and ``vtkActor.SetTexture``. So the
 * decoded image pixels are copied into a ``vtkImageData`` (RGBA, unsigned
 * char) and that image is set as the texture input. The image is flipped
 * vertically because VTK images are bottom-origin while canvas pixels are
 * top-origin.
 * @param vtk
 * @param actor
 * @param texture
 */
async function applyTexture(
  vtk: VtkWasmNamespace,
  actor: VtkActor,
  texture: TextureConfig | undefined,
): Promise<void> {
  if (!texture) {
    return;
  }
  const img = await loadImage(texture.url);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }
  ctx.drawImage(img, 0, 0);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

  const RgbaComponents = 4;
  const imageData = vtk.vtkImageData();
  imageData.setDimensions(canvas.width, canvas.height, 1);

  // VTK image rows are bottom-origin; canvas rows are top-origin. Flip Y by
  // writing each source row into the mirrored destination row.
  const rowBytes = canvas.width * RgbaComponents;
  const flipped = new Uint8Array(data.length);
  for (let y = 0; y < canvas.height; y++) {
    const srcStart = y * rowBytes;
    const dstStart = (canvas.height - 1 - y) * rowBytes;
    flipped.set(data.subarray(srcStart, srcStart + rowBytes), dstStart);
  }

  // Build the RGBA scalars as an explicit unsigned-char array.
  // allocateScalars on vtkImageData leaves getScalars() pointing at a
  // default Int16 array in this vtk-wasm build, so set the scalars directly
  // via the point data instead.
  const scalars = vtk.vtkUnsignedCharArray({
    numberOfComponents: RgbaComponents,
  });
  await scalars.setArray(flipped);
  const pointData = await imageData.getPointData();
  pointData.setScalars(scalars);

  const vtkTexture = vtk.vtkTexture();
  vtkTexture.setInputData(imageData);
  actor.setTexture(vtkTexture);
}

/**
 * Build a complete VTK.wasm actor from an {@link ActorConfig} and add it to the renderer.
 * @param vtk
 * @param cfg
 * @param _index
 * @param ren
 */
async function setupActor(
  vtk: VtkWasmNamespace,
  cfg: ActorConfig,
  _index: number,
  ren: VtkRenderer,
): Promise<void> {
  const sourceResult: SourceResult | undefined =
    cfg.source.type === "mesh"
      ? await createMeshSource(vtk, cfg.source)
      : cfg.source.type === "points"
        ? await createPointsSource(vtk, cfg.source)
        : createSource(vtk, cfg.source);

  if (!sourceResult?.output) {
    return;
  }

  if (cfg.source.pointData ?? cfg.source.tCoords) {
    const pd = await getPolyData(sourceResult);
    await injectPointData(vtk, pd, cfg.source.pointData);
    await injectTcoords(vtk, pd, cfg.source.tCoords);
  }

  let currentResult = sourceResult;
  if (cfg.source.filters && cfg.source.filters.length > 0) {
    currentResult = await applyFilters(vtk, sourceResult, cfg.source.filters);
  }

  const mapperInput = await setupNormals(vtk, currentResult, cfg.normals);

  // vtkSphereSource does not expose tcoord generation in this vtk-wasm
  // build, so derive equirectangular UVs when a texture is attached. The
  // coords are injected into the final pipeline output (after normals) and
  // the polydata is handed to the mapper directly via setInputData so a
  // later pipeline re-execution cannot discard them.
  let sphereTexturePolyData: VtkPolyData | undefined;
  if (cfg.texture && cfg.source.type === "sphere" && !cfg.source.tCoords) {
    sphereTexturePolyData = await getPolyData(mapperInput);
    await generateSphereTcoords(vtk, sphereTexturePolyData);
  }

  const mapper = vtk.vtkPolyDataMapper();
  if (sphereTexturePolyData) {
    await mapper.setInputData(sphereTexturePolyData);
  } else {
    await (mapperInput.isFilter
      ? mapper.setInputConnection(await mapperInput.output.getOutputPort())
      : mapper.setInputData(mapperInput.output));
  }

  const actor = vtk.vtkActor({ mapper });
  const prop = await actor.getProperty();
  prop.setColor(cfg.color[0], cfg.color[1], cfg.color[2]);
  prop.setOpacity(cfg.opacity);

  const styleMap: Record<string, number> = {
    surface: 2,
    wireframe: 1,
    points: 0,
  };
  const rep = styleMap[cfg.style];
  if (rep !== undefined) {
    prop.setRepresentation(rep);
  }

  if (cfg.shading === "gouraud") {
    prop.setInterpolationToGouraud();
  } else if (cfg.shading === "flat") {
    prop.setInterpolationToFlat();
  }

  if (cfg.edges) {
    prop.setEdgeVisibility(1);
    prop.setEdgeColor(
      cfg.edges.color[0],
      cfg.edges.color[1],
      cfg.edges.color[2],
    );
  }

  await applyPbr(actor, cfg.pbr);

  if (cfg.actorType === "points") {
    const DefaultPointSize = 5;
    prop.setPointSize(cfg.pointSize ?? DefaultPointSize);
    prop.setRepresentationToPoints();
  }

  await applyTexture(vtk, actor, cfg.texture);

  ren.addActor(actor);
}

/**
 * Apply camera settings from the scene configuration.
 * @param ren
 * @param camConfig
 */
async function setupCamera(
  ren: VtkRenderer,
  camConfig: CameraConfig,
): Promise<void> {
  const cam = await ren.getActiveCamera();
  if (camConfig.position) {
    cam.setPosition(
      camConfig.position[0],
      camConfig.position[1],
      camConfig.position[2],
    );
  }

  if (camConfig.focalPoint) {
    cam.setFocalPoint(
      camConfig.focalPoint[0],
      camConfig.focalPoint[1],
      camConfig.focalPoint[2],
    );
  }

  if (camConfig.viewUp) {
    cam.setViewUp(
      camConfig.viewUp[0],
      camConfig.viewUp[1],
      camConfig.viewUp[2],
    );
  }

  if (camConfig.viewAngle !== undefined) {
    cam.setViewAngle(camConfig.viewAngle);
  }

  if (camConfig.clippingRange) {
    cam.setClippingRange(
      camConfig.clippingRange[0],
      camConfig.clippingRange[1],
    );
  }

  if (camConfig.parallelProjection) {
    cam.setParallelProjection(1);
  }

  if (camConfig.viewVector && camConfig.viewUp) {
    cam.setPosition(
      camConfig.viewVector[0],
      camConfig.viewVector[1],
      camConfig.viewVector[2],
    );
    cam.setViewUp(
      camConfig.viewUp[0],
      camConfig.viewUp[1],
      camConfig.viewUp[2],
    );
    const OriginX = 0;
    const OriginY = 0;
    const OriginZ = 0;
    cam.setFocalPoint(OriginX, OriginY, OriginZ);
    ren.resetCamera();
    ren.resetCameraClippingRange();
  }
}

/**
 * Create an absolutely-positioned HTML overlay for 2D text.
 * @param cfg
 * @param containerElement
 */
/** Margin between the chart canvas edge and the plot area, in pixels. */
const ChartMargin = 48;
/** Number of grid divisions per axis. */
const GridDivisions = 4;
/** Relative vertical padding added to the data range. */
const DataPaddingRatio = 0.05;
/** Fraction of the category slot occupied by a bar. */
const BarWidthFactor = 0.8;
/** Default marker size for scatter series, in pixels. */
const DefaultMarkerSize = 6;
/** Axis stroke width. */
const AxisLineWidth = 1.5;
/** Title offset below the chart margin, in pixels. */
const TitleOffsetY = 4;
/** Distance of the rotated y-axis label from the left edge, in pixels. */
const LabelOffsetY = 12;
/** Legend box geometry, in pixels. */
const LegendBoxWidth = 140;
const LegendLineHeight = 20;
const LegendTopPad = 8;
const LegendLeftPad = 8;
const LegendTextOffsetX = 28;
const LegendTextOffsetY = 17;
const LegendSwatchOffsetY = 12;
const LegendSwatchWidth = 14;
const LegendSwatchHeight = 4;
/** Font sizes, in pixels. */
const ChartTitleFontSize = 16;
const ChartAxisFontSize = 14;
const ChartLegendFontSize = 12;

/** Linear scale mapping data values to canvas pixels. */
interface PixelScale {
  dataMin: number;
  dataMax: number;
  canvasStart: number;
  canvasSize: number;
}

/** Convert an RGB triple in [0, 1] to a CSS color string. */
function cssColor(c: [number, number, number]): string {
  const RgbMax = 255;
  const r = Math.round(c[0] * RgbMax);
  const g = Math.round(c[1] * RgbMax);
  const b = Math.round(c[2] * RgbMax);
  return `rgb(${String(r)},${String(g)},${String(b)})`;
}

/** Map a data value through a pixel scale. */
function toPx(value: number, scale: PixelScale): number {
  return (
    scale.canvasStart +
    ((value - scale.dataMin) / (scale.dataMax - scale.dataMin)) *
      scale.canvasSize
  );
}

/**
 * Pair each x value of a series with its y value, skipping missing y values.
 * @param series - Series whose x and y arrays may have different lengths.
 * @returns Pairs of x and y values that both exist.
 */
function seriesPoints(series: {
  x: number[];
  y: number[];
}): [number, number][] {
  return series.x.reduce<[number, number][]>((points, xv, i) => {
    const yv = series.y[i];
    if (yv !== undefined) {
      points.push([xv, yv]);
    }
    return points;
  }, []);
}

/**
 * Render 2D chart overlays onto a canvas layered above the WebGL canvas.
 *
 * Charts are drawn with the 2D canvas API instead of VTK chart classes
 * because VTK.wasm does not yet expose usable VTK::ChartsCore objects in
 * the rendering binary. The backend can switch once upstream chart classes
 * become available.
 * @param charts - Chart configurations from the scene data.
 * @param containerElement - Element that hosts the WebGL canvas.
 */
function setupCharts(
  charts: ChartConfig[],
  containerElement: HTMLElement,
): void {
  const [chart] = charts;
  if (!chart) {
    return;
  }
  const canvas = document.createElement("canvas");
  canvas.width = chart.width;
  canvas.height = chart.height;
  canvas.style.position = "absolute";
  canvas.style.left = "50%";
  canvas.style.top = "50%";
  canvas.style.transform = "translate(-50%, -50%)";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9";
  canvas.style.background = "rgba(255,255,255,0.92)";
  canvas.style.borderRadius = "4px";
  containerElement.append(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const plotWidth = canvas.width - ChartMargin * 2;
  const plotHeight = canvas.height - ChartMargin * 2;
  const yOrigin = canvas.height - ChartMargin;

  // Combined data range across all series
  let xMin = Number.POSITIVE_INFINITY;
  let xMax = Number.NEGATIVE_INFINITY;
  let yMin = Number.POSITIVE_INFINITY;
  let yMax = Number.NEGATIVE_INFINITY;
  for (const series of chart.series) {
    for (const x of series.x) {
      xMin = Math.min(xMin, x);
      xMax = Math.max(xMax, x);
    }
    for (const y of series.y) {
      yMin = Math.min(yMin, y);
      yMax = Math.max(yMax, y);
    }
  }
  if (xMin === xMax) {
    xMax = xMin + 1;
  }
  if (yMin === yMax) {
    yMax = yMin + 1;
  }
  const padY = (yMax - yMin) * DataPaddingRatio;
  yMin -= padY;
  yMax += padY;

  const xScale: PixelScale = {
    dataMin: xMin,
    dataMax: xMax,
    canvasStart: ChartMargin,
    canvasSize: plotWidth,
  };
  const yScale: PixelScale = {
    dataMin: yMin,
    dataMax: yMax,
    canvasStart: yOrigin,
    canvasSize: -plotHeight,
  };

  // Axes and grid
  ctx.strokeStyle = "#cccccc";
  ctx.fillStyle = "#555555";
  ctx.lineWidth = 1;
  for (let i = 0; i <= GridDivisions; i++) {
    const gx = ChartMargin + (plotWidth * i) / GridDivisions;
    const gy = yOrigin - (plotHeight * i) / GridDivisions;
    ctx.beginPath();
    ctx.moveTo(gx, yOrigin);
    ctx.lineTo(gx, ChartMargin);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ChartMargin, gy);
    ctx.lineTo(canvas.width - ChartMargin, gy);
    ctx.stroke();
  }
  ctx.strokeStyle = "#333333";
  ctx.lineWidth = AxisLineWidth;
  ctx.strokeRect(ChartMargin, ChartMargin, plotWidth, plotHeight);

  // Labels and title
  ctx.fillStyle = "#333333";
  ctx.font = `${String(ChartAxisFontSize)}px sans-serif`;
  ctx.textAlign = "center";
  if (chart.title) {
    ctx.font = `bold ${String(ChartTitleFontSize)}px sans-serif`;
    ctx.fillText(chart.title, canvas.width / 2, ChartMargin / 2 + TitleOffsetY);
    ctx.font = `${String(ChartAxisFontSize)}px sans-serif`;
  }
  if (chart.xLabel) {
    ctx.fillText(chart.xLabel, canvas.width / 2, canvas.height - 10);
  }
  if (chart.yLabel) {
    ctx.save();
    ctx.translate(LabelOffsetY, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(chart.yLabel, 0, 0);
    ctx.restore();
  }

  // Series
  for (const series of chart.series) {
    const color = cssColor(series.color);
    if (series.kind === "bar") {
      const barWidth = (plotWidth / series.x.length) * BarWidthFactor;
      ctx.fillStyle = color;
      for (const [xv, yv] of seriesPoints(series)) {
        const left = toPx(xv, xScale) - barWidth / 2;
        const top = toPx(yv, yScale);
        ctx.fillRect(left, top, barWidth, yOrigin - top);
      }
    } else if (series.kind === "scatter") {
      ctx.fillStyle = color;
      const radius = (series.size ?? DefaultMarkerSize) / 2;
      for (const [xv, yv] of seriesPoints(series)) {
        ctx.beginPath();
        ctx.arc(toPx(xv, xScale), toPx(yv, yScale), radius, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.strokeStyle = color;
      ctx.lineWidth = series.width ?? 2;
      ctx.beginPath();
      for (const [i, xv] of series.x.entries()) {
        const py = toPx(series.y[i] ?? 0, yScale);
        const px = toPx(xv, xScale);
        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    }
  }

  // Legend
  const labeled = chart.series.filter((s) => s.label);
  if (labeled.length > 0) {
    const boxHeight = labeled.length * LegendLineHeight + 10;
    const bx = canvas.width - ChartMargin - LegendBoxWidth;
    const by = ChartMargin + LegendTopPad;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillRect(bx, by, LegendBoxWidth, boxHeight);
    ctx.strokeStyle = "#999999";
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, LegendBoxWidth, boxHeight);
    ctx.font = `${String(ChartLegendFontSize)}px sans-serif`;
    ctx.textAlign = "left";
    for (const [i, s] of labeled.entries()) {
      ctx.fillStyle = cssColor(s.color);
      ctx.fillRect(
        bx + LegendLeftPad,
        by + LegendSwatchOffsetY + i * LegendLineHeight,
        LegendSwatchWidth,
        LegendSwatchHeight,
      );
      ctx.fillStyle = "#333333";
      ctx.fillText(
        s.label ?? "",
        bx + LegendTextOffsetX,
        by + LegendTextOffsetY + i * LegendLineHeight,
      );
    }
  }
}

function setupTextActor(
  cfg: TextActorConfig,
  containerElement: HTMLElement,
): void {
  const PercentageMultiplier = 100;
  const RgbMax = 255;
  const div = document.createElement("div");
  div.textContent = cfg.text;
  div.style.position = "absolute";
  div.style.left = `${String(cfg.position[0] * PercentageMultiplier)}%`;
  div.style.bottom = `${String(cfg.position[1] * PercentageMultiplier)}%`;
  const r = Math.round(cfg.color[0] * RgbMax);
  const g = Math.round(cfg.color[1] * RgbMax);
  const b = Math.round(cfg.color[2] * RgbMax);
  div.style.color = `rgba(${String(r)},${String(g)},${String(b)},${String(cfg.opacity)})`;
  div.style.fontSize = `${String(cfg.fontSize)}px`;
  div.style.fontWeight = cfg.bold ? "bold" : "normal";
  div.style.fontStyle = cfg.italic ? "italic" : "normal";
  div.style.pointerEvents = "none";
  div.style.zIndex = "10";
  div.style.whiteSpace = "pre";
  div.style.textShadow =
    "1px 1px 2px rgba(0,0,0,0.8), -1px -1px 2px rgba(0,0,0,0.8)";
  containerElement.append(div);
}

/**
 * Apply a chain of filters (shrink, tube, clip, contour) to a source.
 * @param vtk
 * @param sourceResult
 * @param filters
 * @returns The final {@link SourceResult} after all filters have been applied in sequence.
 */
async function applyFilters(
  vtk: VtkWasmNamespace,
  sourceResult: SourceResult,
  filters: FilterConfig[],
): Promise<SourceResult> {
  let current = sourceResult;
  for (const f of filters) {
    if (f.type === "shrink" && f.shrinkFactor !== undefined) {
      current = await applyShrinkFilter(vtk, current, f.shrinkFactor); // eslint-disable-line no-await-in-loop -- VTK.wasm requires sequential await
    } else if (
      f.type === "smooth" &&
      f.nIterations !== undefined &&
      f.relaxationFactor !== undefined
    ) {
      // eslint-disable-next-line no-await-in-loop -- VTK.wasm requires sequential await
      current = await applySmoothFilter(vtk, current, {
        nIterations: f.nIterations,
        relaxationFactor: f.relaxationFactor,
      });
    } else if (
      f.type === "tube" &&
      f.radius !== undefined &&
      f.numberOfSides !== undefined
    ) {
      current = await applyTubeFilter(vtk, current, f.radius, f.numberOfSides); // eslint-disable-line no-await-in-loop -- VTK.wasm requires sequential await
    } else if (
      f.type === "clip" &&
      f.normal &&
      f.origin &&
      f.invert !== undefined
    ) {
      // eslint-disable-next-line no-await-in-loop -- VTK.wasm requires sequential await
      current = await applyClipFilter(vtk, current, {
        normal: f.normal,
        origin: f.origin,
        invert: f.invert,
      });
    } else if (
      f.type === "contour" &&
      f.values &&
      f.scalarName &&
      f.scalarData
    ) {
      // eslint-disable-next-line no-await-in-loop -- VTK.wasm requires sequential await
      current = await applyContourFilter(vtk, current, {
        values: f.values,
        scalarName: f.scalarName,
        scalarData: f.scalarData,
      });
    }
  }

  return current;
}

/**
 * Manual Laplacian smooth filter — relax each vertex toward the average
 * of its edge-adjacent neighbours.
 *
 * VTK.wasm does not register a deserializer for ``vtkSmoothPolyDataFilter``
 * in the rendering-mode binary, so smoothing is computed manually here,
 * following the same workaround pattern as the shrink filter.
 * @param vtk
 * @param sourceResult
 * @param options - Smoothing parameters.
 * @param options.nIterations - Number of Laplacian iterations.
 * @param options.relaxationFactor - Relaxation factor per iteration.
 * @returns A {@link SourceResult} with smoothed points.
 */
async function applySmoothFilter(
  vtk: VtkWasmNamespace,
  sourceResult: SourceResult,
  options: { nIterations: number; relaxationFactor: number },
): Promise<SourceResult> {
  const inputPd = await getPolyData(sourceResult);
  const pointsObject = await inputPd.getPoints();
  const inPoints = await pointsObject.getData();
  const polysObject = await inputPd.getPolys();
  const polys = await polysObject.getData();
  if (polys.length === 0) {
    return sourceResult;
  }

  // Build point adjacency from polygon edges
  const neighbours: Map<number, Set<number>> = new Map();
  let index = 0;
  while (index < polys.length) {
    const nVerts = at(polys, index);
    index++;
    for (let k = 0; k < nVerts; k++) {
      const a = at(polys, index + k);
      const b = at(polys, index + ((k + 1) % nVerts));
      const edges: [number, number][] = [
        [a, b],
        [b, a],
      ];
      for (const [u, v] of edges) {
        let set = neighbours.get(u);
        if (!set) {
          set = new Set();
          neighbours.set(u, set);
        }
        set.add(v);
      }
    }
    index += nVerts;
  }

  const nPoints = inPoints.length / PointStride;
  let points = new Float32Array(nPoints * PointStride);
  for (let i = 0; i < inPoints.length; i++) {
    points[i] = at(inPoints, i);
  }
  const next = new Float32Array(nPoints * PointStride);
  for (let iter = 0; iter < options.nIterations; iter++) {
    for (let pi = 0; pi < nPoints; pi++) {
      const set = neighbours.get(pi);
      if (!set || set.size === 0) {
        for (const c of [Xoffset, Yoffset, Zoffset]) {
          next[pi * PointStride + c] = points[pi * PointStride + c] ?? 0;
        }
      } else {
        let sx = 0;
        let sy = 0;
        let sz = 0;
        for (const ni of set) {
          sx += points[ni * PointStride + Xoffset] ?? 0;
          sy += points[ni * PointStride + Yoffset] ?? 0;
          sz += points[ni * PointStride + Zoffset] ?? 0;
        }
        const n = set.size;
        const channels: [number, number][] = [
          [Xoffset, sx],
          [Yoffset, sy],
          [Zoffset, sz],
        ];
        for (const [c, s] of channels) {
          const avg = s / n;
          const cur = points[pi * PointStride + c] ?? 0;
          next[pi * PointStride + c] =
            cur + options.relaxationFactor * (avg - cur);
        }
      }
    }
    const swap = points;
    points = next;
    next.fill(0);
    void swap;
  }

  const outputPd = vtk.vtkPolyData();
  const outPointsObject = await outputPd.getPoints();
  const PointComponents = 3;
  await outPointsObject.setData(points, PointComponents);
  const outPolysObject = await outputPd.getPolys();
  await outPolysObject.setData(new Uint32Array(Array.from(polys)));
  return { output: outputPd, isFilter: false };
}

/**
 * Manual shrink filter — move each cell's vertices toward its centroid.
 *
 * VTK.wasm exposes `vtkShrinkPolyData` as a factory function, but the
 * rendering-mode WASM binary does not register a deserializer for it,
 * so the `vtkObjectManager` cannot track the object. This manual
 * implementation is used as a workaround.
 * @param vtk
 * @param sourceResult
 * @param shrinkFactor
 * @returns A {@link SourceResult} with each cell shrunk toward its centroid.
 */
async function applyShrinkFilter(
  vtk: VtkWasmNamespace,
  sourceResult: SourceResult,
  shrinkFactor: number,
): Promise<SourceResult> {
  const inputPd = await getPolyData(sourceResult);
  const pointsObject = await inputPd.getPoints();
  const inPoints = await pointsObject.getData();
  const polysObject = await inputPd.getPolys();
  const polys = await polysObject.getData();
  if (polys.length === 0) {
    return sourceResult;
  }

  const resultPoints: number[] = [];
  const resultPolys: number[] = [];
  let offset = 0;
  let index = 0;
  while (index < polys.length) {
    const nVerts = at(polys, index);
    index++;
    let cx = 0;
    let cy = 0;
    let cz = 0;
    const indices: number[] = [];
    for (let corner = 0; corner < nVerts; corner++) {
      const vi = at(polys, index + corner);
      indices.push(vi);
      cx += at(inPoints, vi * PointStride + Xoffset);
      cy += at(inPoints, vi * PointStride + Yoffset);
      cz += at(inPoints, vi * PointStride + Zoffset);
    }

    cx /= nVerts;
    cy /= nVerts;
    cz /= nVerts;
    resultPolys.push(nVerts);
    for (let k = 0; k < nVerts; k++) {
      const pi = indices[k] ?? 0;
      const px = at(inPoints, pi * PointStride + Xoffset);
      const py = at(inPoints, pi * PointStride + Yoffset);
      const pz = at(inPoints, pi * PointStride + Zoffset);
      resultPoints.push(
        cx + (px - cx) * shrinkFactor,
        cy + (py - cy) * shrinkFactor,
        cz + (pz - cz) * shrinkFactor,
      );
      resultPolys.push(offset + k);
    }

    offset += nVerts;
    index += nVerts;
  }

  const outputPd = vtk.vtkPolyData();
  const outPointsObject = await outputPd.getPoints();
  const PointComponents = 3;
  await outPointsObject.setData(
    new Float32Array(resultPoints),
    PointComponents,
  );
  const outPolysObject = await outputPd.getPolys();
  await outPolysObject.setData(new Uint32Array(resultPolys));
  return { output: outputPd, isFilter: false };
}

/**
 * Apply a tube filter to thicken line geometry.
 * @param vtk
 * @param sourceResult
 * @param radius
 * @param numberOfSides
 * @returns A {@link SourceResult} with a tube filter applied.
 */
async function applyTubeFilter(
  vtk: VtkWasmNamespace,
  sourceResult: SourceResult,
  radius: number,
  numberOfSides: number,
): Promise<SourceResult> {
  const tubeFilter = vtk.vtkTubeFilter({
    radius,
    numberOfSides,
  });
  await connectInput(tubeFilter, sourceResult);
  return { output: tubeFilter, isFilter: true };
}

/**
 * Apply a clip filter using VTK.wasm's built-in vtkClipPolyData.
 * @param vtk
 * @param sourceResult
 * @param options - Clip plane parameters.
 * @param options.normal - Plane normal direction.
 * @param options.origin - Plane origin point.
 * @param options.invert - Whether to invert the clip.
 * @returns A {@link SourceResult} containing only kept cells.
 */
async function applyClipFilter(
  vtk: VtkWasmNamespace,
  sourceResult: SourceResult,
  options: {
    normal: [number, number, number];
    origin: [number, number, number];
    invert: boolean;
  },
): Promise<SourceResult> {
  const { normal, origin, invert } = options;
  const plane = vtk.vtkPlane();
  plane.setOrigin(origin[0], origin[1], origin[2]);
  plane.setNormal(normal[0], normal[1], normal[2]);

  const clipFilter = vtk.vtkClipPolyData();
  clipFilter.setClipFunction(plane);
  clipFilter.setInsideOut(invert ? 1 : 0);
  await connectInput(clipFilter, sourceResult);
  return { output: clipFilter, isFilter: true };
}

/**
 * Inject scalar data into PolyData and extract isocontour lines.
 *
 * VTK.wasm exposes `vtkContourFilter` as a factory function, but the
 * rendering-mode WASM binary does not register a deserializer for it,
 * so the `vtkObjectManager` cannot track the object. Scalar injection
 * is done here, then {@link applyContourManual} performs the extraction.
 * @param vtk
 * @param sourceResult
 * @param options - Contour parameters.
 * @param options.values - Contour values to extract.
 * @param options.scalarName - Name of the scalar array.
 * @param options.scalarData - Scalar data values.
 * @returns A {@link SourceResult} containing the extracted isocontour lines.
 */
async function applyContourFilter(
  vtk: VtkWasmNamespace,
  sourceResult: SourceResult,
  options: { values: number[]; scalarName: string; scalarData: number[] },
): Promise<SourceResult> {
  const { values, scalarName, scalarData } = options;
  const inputPd = await getPolyData(sourceResult);

  const ComponentsOne = 1;
  const scalars = vtk.vtkFloatArray({
    numberOfComponents: ComponentsOne,
    values: Float32Array.from(scalarData),
    name: scalarName,
  });
  const pd = await inputPd.getPointData();
  pd.addArray(scalars);
  pd.setActiveScalars(scalarName);

  return applyContourManual(vtk, inputPd, values, scalarName);
}

/**
 * Collect the intersection points of a contour value along the edges of a triangle.
 * @param tri
 * @param value
 * @param inPoints
 * @returns Flat array of intersection coordinates (0 or 6 elements).
 */
function collectEdgeIntersections(
  tri: [number, number, number, number][],
  value: number,
  inPoints: Float32Array | Uint32Array,
): number[] {
  const edgePoints: number[] = [];
  const crossing = tri.filter(
    ([, , sa, sb]) =>
      (sa <= value && value < sb) || (sb <= value && value < sa),
  );
  for (const [ai, bi, sa, sb] of crossing) {
    const t = (value - sa) / (sb - sa);
    edgePoints.push(
      at(inPoints, ai * PointStride + Xoffset) +
        t *
          (at(inPoints, bi * PointStride + Xoffset) -
            at(inPoints, ai * PointStride + Xoffset)),
      at(inPoints, ai * PointStride + Yoffset) +
        t *
          (at(inPoints, bi * PointStride + Yoffset) -
            at(inPoints, ai * PointStride + Yoffset)),
      at(inPoints, ai * PointStride + Zoffset) +
        t *
          (at(inPoints, bi * PointStride + Zoffset) -
            at(inPoints, ai * PointStride + Zoffset)),
    );
  }

  return edgePoints;
}

/**
 * Manual marching-triangles contour extraction.
 *
 * See {@link applyContourFilter} for why this manual implementation is
 * needed instead of VTK.wasm's `vtkContourFilter`.
 * @param vtk
 * @param inputPd
 * @param values
 * @param scalarName
 * @returns A {@link SourceResult} containing the marching-triangles contour line segments.
 */
async function applyContourManual(
  vtk: VtkWasmNamespace,
  inputPd: VtkPolyData,
  values: number[],
  scalarName: string,
): Promise<SourceResult> {
  const pointsObject = await inputPd.getPoints();
  const inPoints = await pointsObject.getData();
  const polysObject = await inputPd.getPolys();
  const polys = await polysObject.getData();
  const pointDataObject = await inputPd.getPointData();
  const scalarsArray = pointDataObject.getArrayByName(scalarName);
  if (polys.length === 0 || !scalarsArray) {
    return { output: inputPd, isFilter: false };
  }

  const scalarValues = await scalarsArray.getData();

  const outPoints: number[] = [];
  const outPolys: number[] = [];
  let pointIndex = 0;

  let index = 0;
  const TriangleVerts = 3;
  const EdgePointsRequired = 6;
  const PointIndexIncrement = 2;
  const OutPolyVerts = 2;
  while (index < polys.length) {
    const nVerts = at(polys, index);
    index++;
    if (nVerts === TriangleVerts) {
      const index0 = at(polys, index);
      const index1 = at(polys, index + 1);
      const index2 = at(polys, index + 2);
      const s0 = at(scalarValues, index0);
      const s1 = at(scalarValues, index1);
      const s2 = at(scalarValues, index2);
      const tri: [number, number, number, number][] = [
        [index0, index1, s0, s1],
        [index1, index2, s1, s2],
        [index2, index0, s2, s0],
      ];
      const contours = values
        .map((value) => collectEdgeIntersections(tri, value, inPoints))
        .filter((edgePoints) => edgePoints.length === EdgePointsRequired);
      for (const edgePoints of contours) {
        const Index0 = 0;
        const Index1 = 1;
        const Index2 = 2;
        const Index3 = 3;
        const Index4 = 4;
        const Index5 = 5;
        outPoints.push(
          edgePoints[Index0] ?? 0,
          edgePoints[Index1] ?? 0,
          edgePoints[Index2] ?? 0,
          edgePoints[Index3] ?? 0,
          edgePoints[Index4] ?? 0,
          edgePoints[Index5] ?? 0,
        );
        outPolys.push(OutPolyVerts, pointIndex, pointIndex + 1);
        pointIndex += PointIndexIncrement;
      }
    }

    index += nVerts;
  }

  const outputPd = vtk.vtkPolyData();
  if (outPoints.length > 0) {
    const outPointsObject = await outputPd.getPoints();
    const PointComponents = 3;
    await outPointsObject.setData(new Float32Array(outPoints), PointComponents);
    const outLinesObject = await outputPd.getLines();
    await outLinesObject.setData(new Uint32Array(outPolys));
  }

  return { output: outputPd, isFilter: false };
}
