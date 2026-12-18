import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Move,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  ShoppingBag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CATALOG_ITEMS, CatalogItem, LanguageCode } from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import {
  buildShowroomScene,
  BuiltShowroomScene,
  CAMERA_PRESETS,
  SHOWROOM_HOTSPOTS,
  SHOWROOM_THEMES,
  ShowroomHotspot,
  ShowroomThemeId,
  ShowroomZoneId,
} from './vrShowroomScene';

interface VrShowroomModalProps {
  language: LanguageCode;
  isOpen: boolean;
  initialZone?: ShowroomZoneId;
  shortlistedIds: string[];
  onClose: () => void;
  onAddToEstimate: (item: CatalogItem) => void;
  onBookGuidedTour: (subject: string) => void;
}

export const VrShowroomModal: React.FC<VrShowroomModalProps> = ({
  language,
  isOpen,
  initialZone = 'overview',
  shortlistedIds,
  onClose,
  onAddToEstimate,
  onBookGuidedTour,
}) => {
  const s = APP_STRINGS[language];
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hotspotRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [activeZone, setActiveZone] = useState<ShowroomZoneId>(initialZone);
  const [activeTheme, setActiveTheme] = useState<ShowroomThemeId>('cashmere-walnut');
  const [selectedHotspot, setSelectedHotspot] = useState<ShowroomHotspot | null>(null);
  const [autoPan, setAutoPan] = useState(false);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [headingDeg, setHeadingDeg] = useState(0);
  const [webglFallback, setWebglFallback] = useState<string | null>(null);

  // Imperative bridge to Three.js controller inside useEffect
  const apiRef = useRef<{
    flyTo: (camPos: [number, number, number], targetPos: [number, number, number]) => void;
    panStep: (azimuthRad: number) => void;
    zoomStep: (factor: number) => void;
    setAutoRotate: (enabled: boolean) => void;
    applyTheme: (theme: ShowroomThemeId) => void;
    isSoftwareGl: boolean;
  } | null>(null);

  // Sync initialZone when modal opens
  useEffect(() => {
    if (!isOpen) return;
    setActiveZone(initialZone);
    setSelectedHotspot(null);
    const preset = CAMERA_PRESETS.find((p) => p.id === initialZone) ?? CAMERA_PRESETS[0];
    apiRef.current?.flyTo(preset.cameraPos, preset.targetPos);
  }, [isOpen, initialZone]);

  // Escape key & Arrow pan support
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedHotspot) {
          setSelectedHotspot(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        apiRef.current?.panStep(0.32);
      } else if (e.key === 'ArrowRight') {
        apiRef.current?.panStep(-0.32);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, selectedHotspot, onClose]);

  // Main Three.js WebGL lifecycle
  useEffect(() => {
    if (!isOpen) return;
    const container = mountRef.current;
    if (!container) return;

    setWebglFallback(null);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback('WebGL 3D acceleration is unavailable in this browser context.');
      return;
    }

    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software|ANGLE \(.*SwiftShader/i.test(gpuRenderer);

    // Reconfigure renderer pixel ratio and shadow mode for device capability
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 280);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161513);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 40);
    const startPreset = CAMERA_PRESETS.find((p) => p.id === initialZone) ?? CAMERA_PRESETS[0];
    camera.position.set(...startPreset.cameraPos);

    // PMREM Studio Reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Architectural Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xf6f1e8, 0x3b352d, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.55);
    keyLight.position.set(1.8, 3.05, 1.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const kitchenFill = new THREE.PointLight(0xffdca8, 3.2, 8.5, 1.8);
    kitchenFill.position.set(-2.5, 2.55, -1.2);
    scene.add(kitchenFill);

    const wardrobeFill = new THREE.PointLight(0xffe0b2, 3.0, 8.5, 1.8);
    wardrobeFill.position.set(2.5, 2.55, -1.0);
    scene.add(wardrobeFill);

    // Build Procedural Showroom Geometry & Materials
    const maxAnisotropy = isSoftwareGl ? 1 : Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const builtScene: BuiltShowroomScene = buildShowroomScene(isSoftwareGl, maxAnisotropy);
    scene.add(builtScene.root);

    // OrbitControls tuned for smooth 360° interior inspection
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...startPreset.targetPos);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = true;
    controls.panSpeed = 0.65;
    controls.rotateSpeed = 0.68;
    controls.zoomSpeed = 0.85;
    controls.minDistance = 0.35;
    controls.maxDistance = 5.4;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.6;
    controls.autoRotate = false;
    controls.autoRotateSpeed = 0.75;
    controls.update();

    // Camera transition state
    let isTransitioning = false;
    const goalCamPos = new THREE.Vector3().copy(camera.position);
    const goalTargetPos = new THREE.Vector3().copy(controls.target);

    // Manual pan interpolation state
    let pendingAzimuth = 0;

    // On-demand coalesced rendering loop
    let rafId = 0;
    let needsRender = true;
    let lastHeadingReport = 0;
    let disposed = false;
    let lastTime = performance.now();

    const projectedVec = new THREE.Vector3();
    const camDirVec = new THREE.Vector3();
    const offsetVec = new THREE.Vector3();

    const updateHotspotOverlays = () => {
      const w = renderer.domElement.clientWidth || width;
      const h = renderer.domElement.clientHeight || height;

      for (const hs of SHOWROOM_HOTSPOTS) {
        const el = hotspotRefs.current[hs.id];
        if (!el) continue;

        projectedVec.set(hs.worldPos[0], hs.worldPos[1], hs.worldPos[2]);
        projectedVec.project(camera);

        const inFront = projectedVec.z >= -1 && projectedVec.z < 1;
        const inBounds =
          projectedVec.x >= -0.96 &&
          projectedVec.x <= 0.96 &&
          projectedVec.y >= -0.92 &&
          projectedVec.y <= 0.92;

        if (!inFront || !inBounds) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        const sx = (projectedVec.x * 0.5 + 0.5) * w;
        const sy = (-projectedVec.y * 0.5 + 0.5) * h;
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
        el.style.transform = `translate3d(${Math.round(sx)}px, ${Math.round(sy)}px, 0) translate(-50%, -50%)`;
      }
    };

    const clampCameraInsideRoom = () => {
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, -4.85, 4.85);
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, -4.15, 3.05);
      camera.position.y = THREE.MathUtils.clamp(camera.position.y, 0.72, 2.85);
      controls.target.x = THREE.MathUtils.clamp(controls.target.x, -4.4, 4.4);
      controls.target.z = THREE.MathUtils.clamp(controls.target.z, -4.3, 2.8);
      controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.45, 2.45);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed) return;

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      let keepTicking = false;

      if (isTransitioning) {
        if (isSoftwareGl) {
          camera.position.copy(goalCamPos);
          controls.target.copy(goalTargetPos);
          isTransitioning = false;
        } else {
          const lambda = 6.5;
          camera.position.x = THREE.MathUtils.damp(camera.position.x, goalCamPos.x, lambda, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, goalCamPos.y, lambda, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, goalCamPos.z, lambda, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, goalTargetPos.x, lambda, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, goalTargetPos.y, lambda, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, goalTargetPos.z, lambda, dt);

          const distCam = camera.position.distanceTo(goalCamPos);
          const distTarget = controls.target.distanceTo(goalTargetPos);
          if (distCam < 0.015 && distTarget < 0.015) {
            camera.position.copy(goalCamPos);
            controls.target.copy(goalTargetPos);
            isTransitioning = false;
          } else {
            keepTicking = true;
          }
        }
      }

      if (Math.abs(pendingAzimuth) > 0.002) {
        const step = isSoftwareGl ? pendingAzimuth : pendingAzimuth * Math.min(1, dt * 9);
        pendingAzimuth -= step;
        offsetVec.copy(controls.target).sub(camera.position);
        offsetVec.applyAxisAngle(THREE.Object3D.DEFAULT_UP, step);
        controls.target.copy(camera.position).add(offsetVec);
        if (Math.abs(pendingAzimuth) > 0.002) {
          keepTicking = true;
        } else {
          pendingAzimuth = 0;
        }
      }

      const controlsChanged = controls.update();
      clampCameraInsideRoom();

      if (controls.autoRotate && !isSoftwareGl) {
        keepTicking = true;
      }
      if (controlsChanged && controls.enableDamping) {
        keepTicking = true;
      }

      if (needsRender || keepTicking || controlsChanged) {
        renderer.render(scene, camera);
        updateHotspotOverlays();
        needsRender = false;

        if (now - lastHeadingReport > 120) {
          camera.getWorldDirection(camDirVec);
          const deg = Math.round(((Math.atan2(camDirVec.x, -camDirVec.z) * 180) / Math.PI + 360) % 360);
          setHeadingDeg(deg);
          lastHeadingReport = now;
        }
      }

      if (keepTicking) {
        scheduleRender();
      }
    };

    const scheduleRender = () => {
      if (disposed) return;
      needsRender = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onControlsStart = () => {
      isTransitioning = false;
      pendingAzimuth = 0;
    };

    const onControlsChange = () => {
      scheduleRender();
    };

    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 320);
        const h = Math.max(entry.contentRect.height, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        scheduleRender();
      }
    });
    resizeObserver.observe(container);

    apiRef.current = {
      isSoftwareGl,
      flyTo: (camPos, targetPos) => {
        goalCamPos.set(...camPos);
        goalTargetPos.set(...targetPos);
        isTransitioning = true;
        scheduleRender();
      },
      panStep: (azimuthRad) => {
        isTransitioning = false;
        pendingAzimuth += azimuthRad;
        scheduleRender();
      },
      zoomStep: (factor) => {
        isTransitioning = false;
        offsetVec.copy(camera.position).sub(controls.target);
        const nextLen = THREE.MathUtils.clamp(offsetVec.length() * factor, 0.35, 5.2);
        offsetVec.setLength(nextLen);
        camera.position.copy(controls.target).add(offsetVec);
        clampCameraInsideRoom();
        controls.update();
        scheduleRender();
      },
      setAutoRotate: (enabled) => {
        controls.autoRotate = enabled && !isSoftwareGl;
        scheduleRender();
      },
      applyTheme: (theme) => {
        builtScene.applyTheme(theme);
        scheduleRender();
      },
    };

    // Initial render
    scheduleRender();

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      builtScene.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      apiRef.current = null;
    };
  }, [isOpen, initialZone]);

  if (!isOpen) return null;

  const handleSelectZone = (zoneId: ShowroomZoneId) => {
    setActiveZone(zoneId);
    setSelectedHotspot(null);
    const preset = CAMERA_PRESETS.find((p) => p.id === zoneId) ?? CAMERA_PRESETS[0];
    apiRef.current?.flyTo(preset.cameraPos, preset.targetPos);
  };

  const handleSelectHotspot = (hs: ShowroomHotspot) => {
    setSelectedHotspot(hs);
    setAutoPan(false);
    apiRef.current?.setAutoRotate(false);
    apiRef.current?.flyTo(hs.cameraPos, hs.targetPos);
  };

  const handleThemeChange = (themeId: ShowroomThemeId) => {
    setActiveTheme(themeId);
    apiRef.current?.applyTheme(themeId);
  };

  const handleToggleAutoPan = () => {
    if (apiRef.current?.isSoftwareGl) {
      // Perform deterministic step sweep on software WebGL
      apiRef.current.panStep(-Math.PI / 4);
      return;
    }
    const next = !autoPan;
    setAutoPan(next);
    apiRef.current?.setAutoRotate(next);
  };

  const activeCatalogItem = selectedHotspot
    ? CATALOG_ITEMS.find((c) => c.id === selectedHotspot.catalogItemId) ?? CATALOG_ITEMS[0]
    : null;
  const isHotspotShortlisted = activeCatalogItem
    ? shortlistedIds.includes(activeCatalogItem.id)
    : false;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#121110] flex flex-col overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label="3D VR Showroom Tour"
    >
      {/* Top Showroom Header Bar (Opaque dark charcoal — no backdrop-blur over WebGL) */}
      <header className="relative z-20 bg-[#181715] border-b border-white/15 px-3 sm:px-6 h-14 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-[2px] bg-bronze/20 border border-bronze/50 flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4 text-bronze" />
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-semibold text-white truncate">
              {s.vrHeaderTitle}
            </div>
            <div className="text-[11px] text-white/60 font-mono tabular-nums truncate">
              Drag to pan 360° · Click pins to inspect · Heading {headingDeg}°
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              onBookGuidedTour(
                selectedHotspot
                  ? `Guided VR & Studio Tour — ${selectedHotspot.title}`
                  : 'Book Guided VR & Showroom Tour'
              )
            }
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-bronze hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{s.vrBookTour}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit 3D VR Showroom Tour"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Exit VR</span>
          </button>
        </div>
      </header>

      {/* Main 3D WebGL Viewport */}
      <div className="relative flex-1 bg-[#161513] overflow-hidden">
        {webglFallback ? (
          <div className="h-full flex items-center justify-center p-6 text-center text-white/80">
            <div className="max-w-md space-y-3 bg-[#1E1D1B] border border-white/15 p-6 rounded-[3px]">
              <h2 className="text-lg font-semibold text-white">3D Showroom Unavailable</h2>
              <p className="text-sm text-white/70">{webglFallback}</p>
              <button
                type="button"
                onClick={() => onBookGuidedTour('Book In-Person Studio Tour')}
                className="px-4 py-2 bg-bronze text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Book Guided Bangalore / Gulbarga Visit
              </button>
            </div>
          </div>
        ) : (
          <div
            ref={mountRef}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          />
        )}

        {/* Projected Interactive 3D Hotspot Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {SHOWROOM_HOTSPOTS.map((hs) => {
            const isSelected = selectedHotspot?.id === hs.id;
            return (
              <button
                key={hs.id}
                ref={(el) => {
                  hotspotRefs.current[hs.id] = el;
                }}
                type="button"
                onClick={() => handleSelectHotspot(hs)}
                aria-label={`Inspect ${hs.title}`}
                className="group absolute left-0 top-0 opacity-0 pointer-events-auto cursor-pointer focus:outline-none"
              >
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] border text-xs font-semibold shadow-lg transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-bronze text-white border-white'
                      : 'bg-[#1C1B19]/95 text-white border-bronze/75 hover:bg-bronze hover:border-white'
                  }`}
                >
                  <span className="font-mono text-[11px] font-bold">{hs.code}</span>
                  <span className="hidden md:inline text-[11px] font-medium">
                    {hs.zone === 'Kitchen' ? 'Kitchen' : 'Wardrobe'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hotspot Specification Card (Opaque high-contrast surface) */}
        {selectedHotspot && (
          <aside
            aria-label="Selected Showroom Feature Details"
            className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-[calc(100%-1.5rem)] sm:w-[360px] bg-[#1C1B19]/95 border border-bronze/60 rounded-[3px] p-4 sm:p-5 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-bronze">
                  {selectedHotspot.code} · {selectedHotspot.zone} System
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                  {selectedHotspot.title}
                </h3>
                <div className="text-xs text-white/65 mt-0.5">{selectedHotspot.subtitle}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotspot(null)}
                aria-label="Close hotspot details"
                className="p-1 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-2.5 my-2.5 border-y border-white/12 flex items-baseline justify-between gap-2">
              <span className="text-xs text-white/65">Indicative Rate</span>
              <span className="font-mono text-base font-bold text-bronze tabular-nums">
                {selectedHotspot.indicativeRate}
              </span>
            </div>

            <ul className="space-y-1.5 text-xs text-white/80 mb-4">
              {selectedHotspot.specs.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="text-bronze font-bold mt-0.5">·</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-2">
              {activeCatalogItem && (
                <button
                  type="button"
                  onClick={() => onAddToEstimate(activeCatalogItem)}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-[2px] text-xs font-semibold transition-colors cursor-pointer ${
                    isHotspotShortlisted
                      ? 'bg-white text-charcoal'
                      : 'bg-bronze hover:bg-bronze-dark text-white'
                  }`}
                >
                  {isHotspotShortlisted ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>In Estimate</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to Estimate</span>
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onBookGuidedTour(`VR Showroom Inquiry — ${selectedHotspot.title}`)
                }
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-white/10 hover:bg-white/20 text-white rounded-[2px] text-xs font-medium transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Private Quote</span>
              </button>
            </div>
          </aside>
        )}

        {/* Quick Zone Legend Top-Left (Compact opaque pill-free bar) */}
        <div className="hidden md:flex absolute top-4 left-4 z-20 items-center gap-2 bg-[#181715]/95 border border-white/15 rounded-[2px] px-3 py-1.5 text-xs text-white/80">
          <Move className="w-3.5 h-3.5 text-bronze shrink-0" />
          <span>Drag to look 360° · Scroll to zoom · Tap pins K1–K3 &amp; W1–W3</span>
        </div>

        {/* Collapsible Bottom Showroom Control Dock */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-1.5rem)] max-w-4xl">
          <div className="bg-[#181715]/95 border border-white/15 rounded-[3px] shadow-2xl overflow-hidden">
            {/* Dock Header / Collapse Toggle */}
            <div className="px-3 sm:px-4 py-2 flex items-center justify-between gap-2 border-b border-white/10">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {CAMERA_PRESETS.map((preset) => {
                  const active = activeZone === preset.id && !selectedHotspot;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectZone(preset.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-bronze text-white'
                          : 'bg-white/5 text-white/75 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setControlsCollapsed((prev) => !prev)}
                aria-label={controlsCollapsed ? 'Expand showroom controls' : 'Collapse showroom controls'}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-white/70 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{controlsCollapsed ? 'Controls' : 'Hide'}</span>
                {controlsCollapsed ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {!controlsCollapsed && (
              <div className="px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
                {/* 360-Degree Pan & Zoom Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => apiRef.current?.panStep(Math.PI / 4)}
                    title="Pan Left 45°"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/8 hover:bg-white/15 text-white text-xs rounded-[2px] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-bronze" />
                    <span className="hidden sm:inline">Pan -45°</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => apiRef.current?.panStep(-Math.PI / 4)}
                    title="Pan Right 45°"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/8 hover:bg-white/15 text-white text-xs rounded-[2px] cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-bronze" />
                    <span className="hidden sm:inline">Pan +45°</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleAutoPan}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-[2px] transition-colors cursor-pointer ${
                      autoPan
                        ? 'bg-bronze text-white font-semibold'
                        : 'bg-white/8 hover:bg-white/15 text-white/85'
                    }`}
                  >
                    {autoPan ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-bronze" />
                    )}
                    <span>{autoPan ? 'Pause 360°' : 'Auto 360°'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => apiRef.current?.zoomStep(0.8)}
                    aria-label="Zoom in"
                    className="p-1.5 bg-white/8 hover:bg-white/15 text-white rounded-[2px] cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => apiRef.current?.zoomStep(1.25)}
                    aria-label="Zoom out"
                    className="p-1.5 bg-white/8 hover:bg-white/15 text-white rounded-[2px] cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Live 3D Finish Swatch Switcher */}
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-wider text-white/55 hidden sm:inline">
                    Finish:
                  </span>
                  <div className="flex items-center gap-1.5">
                    {SHOWROOM_THEMES.map((theme) => {
                      const active = activeTheme === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => handleThemeChange(theme.id)}
                          title={theme.label}
                          className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[2px] border text-[11px] transition-colors cursor-pointer ${
                            active
                              ? 'border-bronze bg-white/15 text-white font-medium'
                              : 'border-white/15 text-white/65 hover:border-white/40'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-[1px] border border-white/30 shrink-0"
                            style={{ backgroundColor: theme.swatchHex }}
                          />
                          <span className="hidden md:inline">{theme.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
