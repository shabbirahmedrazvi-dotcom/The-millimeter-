import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Cog,
  Compass,
  DoorOpen,
  Layers,
  MessageCircle,
  Move,
  Music,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  ShoppingBag,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { VrAudioEngine, VrSoundscapeMode } from '../utils/vrAudioEngine';
import { CATALOG_ITEMS, CatalogItem, LanguageCode } from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import {
  ACRYLIC_SAMPLES,
  buildShowroomScene,
  BuiltShowroomScene,
  CAMERA_PRESETS,
  MechanismKey,
  MechanismStates,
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

const DEFAULT_MECHANISM_STATES: MechanismStates = {
  'kitchen-hinge': false,
  'kitchen-slider': false,
  'wardrobe-hinge': false,
  'wardrobe-slider': false,
};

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
  const [activeAcrylicId, setActiveAcrylicId] = useState<string>(ACRYLIC_SAMPLES[0].id);
  const [selectedHotspot, setSelectedHotspot] = useState<ShowroomHotspot | null>(null);
  const [mechanismStates, setMechanismStates] = useState<MechanismStates>(
    DEFAULT_MECHANISM_STATES
  );
  const [dockMode, setDockMode] = useState<'zones' | 'components'>('components');
  const [autoPan, setAutoPan] = useState(false);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [headingDeg, setHeadingDeg] = useState(0);
  const [webglFallback, setWebglFallback] = useState<string | null>(null);
  const [audioMode, setAudioMode] = useState<VrSoundscapeMode>('off');
  const [audioVolume, setAudioVolume] = useState<number>(0.6);
  const audioEngineRef = useRef<VrAudioEngine | null>(null);

  const apiRef = useRef<{
    flyTo: (camPos: [number, number, number], targetPos: [number, number, number]) => void;
    panStep: (azimuthRad: number) => void;
    zoomStep: (factor: number) => void;
    setAutoRotate: (enabled: boolean) => void;
    applyTheme: (theme: ShowroomThemeId) => void;
    applyAcrylicSample: (sampleId: string) => void;
    setMechanismOpen: (key: MechanismKey, open: boolean) => void;
    setSelectedHotspotId: (id: string | null) => void;
    isSoftwareGl: boolean;
  } | null>(null);

  const handleSelectHotspot = useCallback(
    (hs: ShowroomHotspot, pickedAcrylicId?: string) => {
      setSelectedHotspot(hs);
      setAutoPan(false);
      apiRef.current?.setAutoRotate(false);
      apiRef.current?.setSelectedHotspotId(hs.id);
      apiRef.current?.flyTo(hs.cameraPos, hs.targetPos);

      // Auto-articulate hinge door / drawer slider on inspection
      if (hs.mechanismKey) {
        const key = hs.mechanismKey;
        setMechanismStates((prev) => ({ ...prev, [key]: true }));
        apiRef.current?.setMechanismOpen(key, true);
        if (hs.category === 'hinge' || hs.category === 'slider') {
          audioEngineRef.current?.playMechanismFeedback(hs.category, true);
        }
      }

      if (pickedAcrylicId) {
        setActiveAcrylicId(pickedAcrylicId);
        apiRef.current?.applyAcrylicSample(pickedAcrylicId);
      }
    },
    []
  );

  const selectHotspotRef = useRef(handleSelectHotspot);
  selectHotspotRef.current = handleSelectHotspot;

  // Sync initialZone when modal opens & clean up audio when modal closes
  useEffect(() => {
    if (!isOpen) {
      audioEngineRef.current?.dispose();
      audioEngineRef.current = null;
      setAudioMode('off');
      return;
    }
    setActiveZone(initialZone);
    setSelectedHotspot(null);
    setMechanismStates(DEFAULT_MECHANISM_STATES);
    const preset = CAMERA_PRESETS.find((p) => p.id === initialZone) ?? CAMERA_PRESETS[0];
    apiRef.current?.setSelectedHotspotId(null);
    apiRef.current?.flyTo(preset.cameraPos, preset.targetPos);
  }, [isOpen, initialZone]);

  useEffect(() => {
    return () => {
      audioEngineRef.current?.dispose();
      audioEngineRef.current = null;
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedHotspot) {
          setSelectedHotspot(null);
          apiRef.current?.setSelectedHotspotId(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        apiRef.current?.panStep(0.32);
      } else if (e.key === 'ArrowRight') {
        apiRef.current?.panStep(-0.32);
      } else if (e.key === 'h' || e.key === 'H') {
        setControlsCollapsed((prev) => !prev);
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
    const isSoftwareGl = /SwiftShader|llvmpipe|Software|ANGLE \(.*SwiftShader/i.test(
      gpuRenderer
    );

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

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback('3D graphics context paused. Reload or book a guided studio visit.');
    };
    const onContextRestored = () => {
      setWebglFallback(null);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161513);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 40);
    const startPreset =
      CAMERA_PRESETS.find((p) => p.id === initialZone) ?? CAMERA_PRESETS[0];
    camera.position.set(...startPreset.cameraPos);

    // PMREM Studio Reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point Architectural Lighting Rig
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

    const maxAnisotropy = isSoftwareGl
      ? 1
      : Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const builtScene: BuiltShowroomScene = buildShowroomScene(
      isSoftwareGl,
      maxAnisotropy
    );
    scene.add(builtScene.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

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
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.autoRotate = false;
    controls.autoRotateSpeed = 0.75;
    controls.update();

    let isTransitioning = false;
    const goalCamPos = new THREE.Vector3().copy(camera.position);
    const goalTargetPos = new THREE.Vector3().copy(controls.target);
    let pendingAzimuth = 0;

    let rafId = 0;
    let needsRender = true;
    let lastHeadingReport = 0;
    let disposed = false;
    let lastTime = performance.now();

    // Reusable zero-GC math helpers
    const projectedVec = new THREE.Vector3();
    const camDirVec = new THREE.Vector3();
    const offsetVec = new THREE.Vector3();
    const pointerNdc = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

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
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            goalCamPos.x,
            lambda,
            dt
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            goalCamPos.y,
            lambda,
            dt
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            goalCamPos.z,
            lambda,
            dt
          );
          controls.target.x = THREE.MathUtils.damp(
            controls.target.x,
            goalTargetPos.x,
            lambda,
            dt
          );
          controls.target.y = THREE.MathUtils.damp(
            controls.target.y,
            goalTargetPos.y,
            lambda,
            dt
          );
          controls.target.z = THREE.MathUtils.damp(
            controls.target.z,
            goalTargetPos.z,
            lambda,
            dt
          );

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
        const step = isSoftwareGl
          ? pendingAzimuth
          : pendingAzimuth * Math.min(1, dt * 9);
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

      // Advance hinge door swing & soft-close drawer glide kinematics
      const mechanismAnimating = builtScene.updateAnimations(dt, isSoftwareGl);
      if (mechanismAnimating) {
        keepTicking = true;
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
          const deg = Math.round(
            ((Math.atan2(camDirVec.x, -camDirVec.z) * 180) / Math.PI + 360) % 360
          );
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

    // 3D Raycasting click & hover over hinges, drawers, and acrylic swatch plaques
    let downX = 0;
    let downY = 0;
    let lastHoverCheck = 0;

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const distSq = (e.clientX - downX) ** 2 + (e.clientY - downY) ** 2;
      if (distSq > 36) return; // Dragged to orbit, ignore click

      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(builtScene.hitProxies, false);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        const hotspotId = hitObj.userData?.hotspotId as string | undefined;
        const acrylicSampleId = hitObj.userData?.acrylicSampleId as
          | string
          | undefined;
        const found = SHOWROOM_HOTSPOTS.find((h) => h.id === hotspotId);
        if (found) {
          selectHotspotRef.current(found, acrylicSampleId);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 65) return;
      lastHoverCheck = now;
      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(builtScene.hitProxies, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : '';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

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
        const nextLen = THREE.MathUtils.clamp(
          offsetVec.length() * factor,
          0.35,
          5.2
        );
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
      applyAcrylicSample: (sampleId) => {
        builtScene.applyAcrylicSample(sampleId);
        scheduleRender();
      },
      setMechanismOpen: (key, open) => {
        builtScene.setMechanismOpen(key, open);
        scheduleRender();
      },
      setSelectedHotspotId: (id) => {
        builtScene.setSelectedHotspotId(id);
        scheduleRender();
      },
    };

    scheduleRender();

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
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
    apiRef.current?.setSelectedHotspotId(null);
    const preset = CAMERA_PRESETS.find((p) => p.id === zoneId) ?? CAMERA_PRESETS[0];
    apiRef.current?.flyTo(preset.cameraPos, preset.targetPos);
  };

  const handleThemeChange = (themeId: ShowroomThemeId) => {
    setActiveTheme(themeId);
    apiRef.current?.applyTheme(themeId);
  };

  const handleSelectAcrylicSample = (sampleId: string) => {
    setActiveAcrylicId(sampleId);
    apiRef.current?.applyAcrylicSample(sampleId);
  };

  const handleToggleMechanism = (key: MechanismKey) => {
    setMechanismStates((prev) => {
      const nextVal = !prev[key];
      apiRef.current?.setMechanismOpen(key, nextVal);
      const kind = key.endsWith('hinge') ? 'hinge' : 'slider';
      audioEngineRef.current?.playMechanismFeedback(kind, nextVal);
      return { ...prev, [key]: nextVal };
    });
  };

  const handleSelectAudioMode = (nextMode: VrSoundscapeMode) => {
    if (!audioEngineRef.current) {
      audioEngineRef.current = new VrAudioEngine();
      audioEngineRef.current.setVolume(audioVolume);
    }
    audioEngineRef.current.setMode(nextMode);
    setAudioMode(nextMode);
  };

  const handleVolumeChange = (val: number) => {
    setAudioVolume(val);
    audioEngineRef.current?.setVolume(val);
  };

  const handleToggleAutoPan = () => {
    if (apiRef.current?.isSoftwareGl) {
      apiRef.current.panStep(-Math.PI / 4);
      return;
    }
    const next = !autoPan;
    setAutoPan(next);
    apiRef.current?.setAutoRotate(next);
  };

  const hardwareHotspots = SHOWROOM_HOTSPOTS.filter((h) => h.category !== 'zone');
  const activeCatalogItem = selectedHotspot
    ? CATALOG_ITEMS.find((c) => c.id === selectedHotspot.catalogItemId) ?? CATALOG_ITEMS[0]
    : null;
  const isHotspotShortlisted = activeCatalogItem
    ? shortlistedIds.includes(activeCatalogItem.id)
    : false;
  const activeAcrylic =
    ACRYLIC_SAMPLES.find((a) => a.id === activeAcrylicId) ?? ACRYLIC_SAMPLES[0];

  return (
    <div
      className="fixed inset-0 h-dvh z-50 bg-[#121110] flex flex-col overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label="3D VR Showroom Tour"
    >
      {/* Top Showroom Header Bar */}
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
              Click 3D units or pins (H1–H2 Hinges · S1–S2 Sliders · A1–A2 Acrylics) · {headingDeg}°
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
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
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
                className="px-4 py-2 bg-[#7D5A2E] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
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
            const isHardware = hs.category !== 'zone';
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
                      ? 'bg-[#7D5A2E] text-white border-white'
                      : isHardware
                      ? 'bg-[#25211A] text-bronze border-bronze hover:bg-[#7D5A2E] hover:text-white hover:border-white'
                      : 'bg-[#1C1B19]/95 text-white border-white/35 hover:bg-bronze hover:border-white'
                  }`}
                >
                  <span className="font-mono text-[11px] font-bold">{hs.code}</span>
                  <span className="hidden md:inline text-[11px] font-medium text-white">
                    {hs.categoryLabel}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hotspot Specification & Interactive Mechanism Inspector Card */}
        {selectedHotspot && (
          <aside
            aria-label="Selected Showroom Feature Details"
            className="absolute top-2.5 inset-x-2.5 sm:inset-x-auto sm:top-5 sm:right-5 z-20 sm:w-[376px] max-h-[54dvh] sm:max-h-[72dvh] overflow-y-auto bg-[#1C1B19] border border-bronze/70 rounded-[3px] p-4 sm:p-5 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-bronze">
                  {selectedHotspot.code} · {selectedHotspot.zone} · {selectedHotspot.categoryLabel}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                  {selectedHotspot.title}
                </h3>
                <div className="text-xs text-white/65 mt-0.5">{selectedHotspot.subtitle}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedHotspot(null);
                  apiRef.current?.setSelectedHotspotId(null);
                }}
                aria-label="Close hotspot details"
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive 3D Mechanism Toggle for Hinges & Soft-Close Sliders */}
            {selectedHotspot.mechanismKey && (
              <div className="my-3 p-3 bg-white/6 border border-white/15 rounded-[2px] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase text-bronze">
                    Live 3D Mechanism Test
                  </div>
                  <div className="text-xs text-white/80 mt-0.5">
                    {selectedHotspot.category === 'hinge'
                      ? mechanismStates[selectedHotspot.mechanismKey]
                        ? 'Shutter open (64°) — inspect cup & hydraulic damper'
                        : 'Shutter closed — tap to swing open'
                      : mechanismStates[selectedHotspot.mechanismKey]
                      ? 'Drawer extended (100%) — inspect steel rails'
                      : 'Drawer closed — tap to slide out'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleMechanism(selectedHotspot.mechanismKey!)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {selectedHotspot.category === 'hinge' ? (
                    <DoorOpen className="w-3.5 h-3.5" />
                  ) : (
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {mechanismStates[selectedHotspot.mechanismKey]
                      ? 'Soft-Close Shut'
                      : selectedHotspot.category === 'hinge'
                      ? 'Swing Open'
                      : 'Slide Out'}
                  </span>
                </button>
              </div>
            )}

            {/* Interactive Acrylic Finish Swatch Swapper for Acrylic Hotspots */}
            {selectedHotspot.category === 'acrylic' && (
              <div className="my-3 p-3 bg-white/6 border border-white/15 rounded-[2px] space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-bronze uppercase flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Live Acrylic Finish Sample</span>
                  </span>
                  <span className="text-white/70">{activeAcrylic.code}</span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {ACRYLIC_SAMPLES.map((sample) => {
                    const isPicked = sample.id === activeAcrylic.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => handleSelectAcrylicSample(sample.id)}
                        title={`${sample.name} (${sample.surface})`}
                        aria-label={`Apply ${sample.name} to 3D cabinets`}
                        className={`h-9 rounded-[2px] border transition-transform cursor-pointer flex items-center justify-center ${
                          isPicked
                            ? 'border-white ring-1 ring-bronze scale-105'
                            : 'border-white/25 hover:border-white/70'
                        }`}
                        style={{ backgroundColor: sample.hex }}
                      >
                        {isPicked && (
                          <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="text-xs space-y-0.5 pt-1 border-t border-white/10">
                  <div className="font-semibold text-white">{activeAcrylic.name}</div>
                  <div className="text-[11px] text-white/70 font-mono tabular-nums">
                    {activeAcrylic.surface} · {activeAcrylic.edgeSeal}
                  </div>
                </div>
              </div>
            )}

            {/* Tabular Hardware / Spec Metrics */}
            {selectedHotspot.metrics && (
              <div className="grid grid-cols-2 gap-2 my-2.5">
                {selectedHotspot.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-white/5 border border-white/10 rounded-[2px] px-2.5 py-1.5"
                  >
                    <div className="text-[10px] text-white/55 uppercase tracking-wide">
                      {m.label}
                    </div>
                    <div className="font-mono text-xs font-semibold text-white tabular-nums mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="py-2.5 my-2.5 border-y border-white/12 flex items-baseline justify-between gap-2">
              <span className="text-xs text-white/65">Indicative System Rate</span>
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
                      : 'bg-[#7D5A2E] hover:bg-[#664823] text-white'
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
                  onBookGuidedTour(
                    selectedHotspot.category === 'acrylic'
                      ? `VR Acrylic Sample Inquiry — ${activeAcrylic.name} (${selectedHotspot.title})`
                      : `VR Hardware Inquiry — ${selectedHotspot.title}`
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-white/10 hover:bg-white/20 text-white rounded-[2px] text-xs font-medium transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Private Quote</span>
              </button>
            </div>

            <a
              href={`https://wa.me/918431252002?text=${encodeURIComponent(
                `Hello Razvi Interior x the Millimeter, I inspected "${selectedHotspot.title}" (${selectedHotspot.code}) in your 3D VR Showroom${
                  selectedHotspot.category === 'acrylic' ? ` with finish "${activeAcrylic.name}"` : ''
                } and would like details & studio consultation.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-[#1F6E43] hover:bg-[#185936] text-white rounded-[2px] text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Discuss {selectedHotspot.code} on WhatsApp</span>
            </a>
          </aside>
        )}

        {/* Quick Zone Legend Top-Left */}
        <div className="hidden md:flex absolute top-4 left-4 z-20 items-center gap-2 bg-[#181715] border border-white/15 rounded-[2px] px-3 py-1.5 text-xs text-white/80">
          <Move className="w-3.5 h-3.5 text-bronze shrink-0" />
          <span>Click hinges, drawers, acrylic racks or pins H1–H2 / S1–S2 / A1–A2 to inspect</span>
        </div>

        {/* Collapsible Bottom Showroom Control Dock */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-1.5rem)] max-w-4xl">
          <div className="bg-[#181715] border border-white/15 rounded-[3px] shadow-2xl overflow-hidden">
            {/* Dock Header: Mode Toggle (Components vs Room Views) + Quick Hotspot Selector */}
            <div className="px-3 sm:px-4 py-2 flex items-center justify-between gap-2 border-b border-white/10">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {/* Compact Mode Switcher */}
                <div className="inline-flex items-center bg-black/40 border border-white/15 rounded-[2px] p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setDockMode('components')}
                    className={`px-2 py-1 text-[11px] font-semibold rounded-[1px] whitespace-nowrap cursor-pointer transition-colors ${
                      dockMode === 'components'
                        ? 'bg-[#7D5A2E] text-white'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    Hardware &amp; Acrylics
                  </button>
                  <button
                    type="button"
                    onClick={() => setDockMode('zones')}
                    className={`px-2 py-1 text-[11px] font-semibold rounded-[1px] whitespace-nowrap cursor-pointer transition-colors ${
                      dockMode === 'zones'
                        ? 'bg-[#7D5A2E] text-white'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    Room Views
                  </button>
                </div>

                {dockMode === 'components'
                  ? hardwareHotspots.map((hs) => {
                      const active = selectedHotspot?.id === hs.id;
                      return (
                        <button
                          key={hs.id}
                          type="button"
                          onClick={() => handleSelectHotspot(hs)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            active
                              ? 'bg-white text-charcoal font-semibold'
                              : 'bg-white/6 text-white/80 hover:bg-white/15 hover:text-white'
                          }`}
                        >
                          <span className="font-mono text-bronze mr-1">{hs.code}</span>
                          <span>
                            {hs.zone} {hs.categoryLabel}
                          </span>
                        </button>
                      );
                    })
                  : CAMERA_PRESETS.map((preset) => {
                      const active = activeZone === preset.id && !selectedHotspot;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectZone(preset.id)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#7D5A2E] text-white'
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
                aria-label={
                  controlsCollapsed ? 'Expand showroom controls' : 'Collapse showroom controls'
                }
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
                        ? 'bg-[#7D5A2E] text-white font-semibold'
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

                {/* Ambient Showroom / CNC Factory Audio Soundscape Toggle */}
                <div className="flex items-center gap-1.5">
                  <div
                    role="group"
                    aria-label="VR Ambient Soundscape"
                    className="inline-flex items-center bg-black/40 border border-white/15 rounded-[2px] p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectAudioMode('off')}
                      title="Mute ambient audio"
                      aria-label="Mute ambient audio"
                      className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded-[1px] whitespace-nowrap cursor-pointer transition-colors ${
                        audioMode === 'off'
                          ? 'bg-white/18 text-white font-medium'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <VolumeX className="w-3.5 h-3.5" />
                      <span className="hidden lg:inline">Mute</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectAudioMode(audioMode === 'showroom' ? 'off' : 'showroom')
                      }
                      title="Soft Showroom Acoustic Lounge Audio"
                      className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded-[1px] whitespace-nowrap cursor-pointer transition-colors ${
                        audioMode === 'showroom'
                          ? 'bg-[#7D5A2E] text-white font-semibold'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      <Music className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Showroom</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectAudioMode(audioMode === 'factory' ? 'off' : 'factory')
                      }
                      title="Millimeter 5-Axis CNC Factory Machinery Hum"
                      className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded-[1px] whitespace-nowrap cursor-pointer transition-colors ${
                        audioMode === 'factory'
                          ? 'bg-[#7D5A2E] text-white font-semibold'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      <Cog className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Factory</span>
                    </button>
                  </div>

                  {audioMode !== 'off' && (
                    <div className="flex items-center gap-1.5 pl-1">
                      <Volume2 className="w-3.5 h-3.5 text-bronze shrink-0" />
                      <input
                        type="range"
                        min={0.1}
                        max={1}
                        step={0.05}
                        value={audioVolume}
                        onChange={(e) => handleVolumeChange(Number(e.target.value))}
                        aria-label="Ambient soundscape volume"
                        className="w-14 sm:w-16 accent-[#B58C52] cursor-pointer"
                      />
                    </div>
                  )}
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
