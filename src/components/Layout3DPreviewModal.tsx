import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Box, RotateCcw, X } from 'lucide-react';
import type { PlacedModule } from './RoomLayoutVisualizer';

interface Layout3DPreviewModalProps {
  isOpen: boolean;
  roomName: string;
  roomWidthMm: number;
  roomDepthMm: number;
  modules: PlacedModule[];
  onClose: () => void;
}

export const Layout3DPreviewModal: React.FC<Layout3DPreviewModalProps> = ({
  isOpen,
  roomName,
  roomWidthMm,
  roomDepthMm,
  modules,
  onClose,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const resetCamRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const container = mountRef.current;
    if (!container) return;

    setWebglError(null);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError('WebGL 3D preview is unavailable on this browser.');
      return;
    }

    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software|ANGLE \(.*SwiftShader/i.test(gpuRenderer);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;

    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 300);
    renderer.setSize(w, h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161513);

    const roomW = roomWidthMm / 1000;
    const roomD = roomDepthMm / 1000;
    const wallH = 2.95;

    const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 60);
    const maxDim = Math.max(roomW, roomD);
    const initialCamPos = new THREE.Vector3(0, maxDim * 0.72 + 1.6, maxDim * 0.92 + 1.2);
    camera.position.copy(initialCamPos);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xf6f0e6, 0x3b352d, 0.9);
    scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xfff1dc, 1.45);
    dir.position.set(roomW * 0.45, 7, roomD * 0.6);
    if (!isSoftwareGl) {
      dir.castShadow = true;
      dir.shadow.mapSize.set(1024, 1024);
    }
    scene.add(dir);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const matFloor = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe6e1d7, roughness: 0.55, metalness: 0.02 })
    );
    const matWall = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.85, metalness: 0 })
    );
    const matCounter = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.25, metalness: 0.05 })
    );
    const matBronze = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xb58c52, roughness: 0.3, metalness: 0.85 })
    );
    const matPlinth = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e1d1b, roughness: 0.6, metalness: 0.2 })
    );

    // Architectural Room Base & Grid
    const floor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(roomW, 0.08, roomD)), matFloor);
    floor.position.set(0, -0.04, 0);
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);

    const grid = new THREE.GridHelper(Math.ceil(Math.max(roomW, roomD)), Math.ceil(Math.max(roomW, roomD)) * 2, 0xb58c52, 0xcac4b8);
    grid.position.y = 0.004;
    scene.add(grid);

    // North & West Architectural Cutaway Walls (keeps view unobstructed from front-right)
    const wallNorth = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(roomW + 0.24, wallH, 0.12)),
      matWall
    );
    wallNorth.position.set(0, wallH / 2, -roomD / 2 - 0.06);
    scene.add(wallNorth);

    const wallWest = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.12, wallH, roomD)),
      matWall
    );
    wallWest.position.set(-roomW / 2 - 0.06, wallH / 2, 0);
    scene.add(wallWest);

    // Dynamic Modular Cabinets from 2D PlacedModules
    const matByColor = new Map<string, THREE.MeshStandardMaterial>();
    for (const mod of modules) {
      let cabMat = matByColor.get(mod.color);
      if (!cabMat) {
        cabMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: new THREE.Color(mod.color),
            roughness: 0.45,
            metalness: 0.06,
          })
        );
        matByColor.set(mod.color, cabMat);
      }

      const rotated = mod.rotation === 90 || mod.rotation === 270;
      const effW = (rotated ? mod.depthMm : mod.widthMm) / 1000;
      const effD = (rotated ? mod.widthMm : mod.depthMm) / 1000;
      const effH = mod.heightMm / 1000;

      const cx = (mod.xMm / 1000) - roomW / 2 + effW / 2;
      const cz = (mod.yMm / 1000) - roomD / 2 + effD / 2;
      const isFloating = mod.typeId.includes('vanity') || mod.typeId.includes('media');
      const baseElevation = isFloating ? 0.28 : 0.08;

      // Plinth
      if (!isFloating) {
        const plinth = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(Math.max(0.1, effW - 0.04), 0.08, Math.max(0.1, effD - 0.04))),
          matPlinth
        );
        plinth.position.set(cx, 0.04, cz);
        scene.add(plinth);
      }

      // Main Cabinet Carcass
      const bodyH = Math.max(0.2, effH - baseElevation);
      const body = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(effW, bodyH, effD)),
        cabMat
      );
      body.position.set(cx, baseElevation + bodyH / 2, cz);
      body.castShadow = !isSoftwareGl;
      body.receiveShadow = !isSoftwareGl;
      scene.add(body);

      // Countertop Stone Slab for low base/island/vanity units
      if (effH <= 1.05) {
        const slab = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(effW + 0.02, 0.035, effD + 0.02)),
          matCounter
        );
        slab.position.set(cx, baseElevation + bodyH + 0.0175, cz);
        scene.add(slab);
      }

      // Bronze Edge Accent Handle
      const trim = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(effW * 0.72, 0.018, 0.018)),
        matBronze
      );
      trim.position.set(cx, baseElevation + bodyH * 0.78, cz + effD / 2 + 0.008);
      scene.add(trim);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.7, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 1.2;
    controls.maxDistance = maxDim * 2.4 + 4;
    controls.update();

    let rafId = 0;
    let disposed = false;
    const renderScene = () => {
      rafId = 0;
      if (disposed) return;
      controls.update();
      renderer.render(scene, camera);
    };

    const scheduleRender = () => {
      if (disposed || rafId) return;
      rafId = window.requestAnimationFrame(renderScene);
    };

    controls.addEventListener('change', scheduleRender);
    resetCamRef.current = () => {
      camera.position.copy(initialCamPos);
      controls.target.set(0, 0.7, 0);
      controls.update();
      scheduleRender();
    };

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nw = Math.max(entry.contentRect.width, 320);
        const nh = Math.max(entry.contentRect.height, 300);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
        scheduleRender();
      }
    });
    ro.observe(container);
    scheduleRender();

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener('change', scheduleRender);
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      resetCamRef.current = null;
    };
  }, [isOpen, roomWidthMm, roomDepthMm, modules]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#121110] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Live 3D Layout Preview"
    >
      <header className="bg-[#181715] border-b border-white/15 px-4 sm:px-6 h-14 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <Box className="w-5 h-5 text-bronze shrink-0" />
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-semibold text-white truncate">
              3D Spatial Preview — {roomName} ({modules.length} modules)
            </div>
            <div className="font-mono text-[11px] text-white/60 tabular-nums truncate">
              {(roomWidthMm / 1000).toFixed(1)}m × {(roomDepthMm / 1000).toFixed(1)}m · Drag to
              orbit · Scroll to zoom
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => resetCamRef.current?.()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium rounded-[2px] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-bronze" />
            <span>Reset View</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Back to 2D</span>
          </button>
        </div>
      </header>

      <div className="relative flex-1 bg-[#161513]">
        {webglError ? (
          <div className="h-full flex items-center justify-center p-6 text-white/80 text-sm">
            {webglError}
          </div>
        ) : (
          <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
        )}
      </div>
    </div>
  );
};
