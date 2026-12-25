"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { StackTrackId, StackTrackItem } from "@/types/home.types";

interface TechStackCanvasProps {
  tracks: StackTrackItem[];
  activeTrack: StackTrackId | "all";
}

interface ProjectedBadgeItem {
  key: string;
  label: string;
  trackId: StackTrackId;
}

interface OrbitNode {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  angleOffset: number;
  baseRadius: number;
  spreadRadius: number;
  yOffset: number;
  visibleInAll: boolean;
  badgeIndex: number;
}

interface TrackOrbitAssembly {
  id: StackTrackId;
  group: THREE.Group;
  ringMaterial: THREE.LineBasicMaterial;
  nodes: OrbitNode[];
  orbitSpeed: number;
  baseScale: number;
}

const TRACK_ORBIT_PRESETS: Record<
  StackTrackId,
  { rotX: number; rotY: number; rotZ: number; radius: number; speed: number }
> = {
  web: { rotX: 0.3, rotY: 0.14, rotZ: 0.1, radius: 1.78, speed: 0.15 },
  mobile: { rotX: -0.24, rotY: 0.62, rotZ: -0.34, radius: 1.88, speed: -0.14 },
  cyber: { rotX: -0.48, rotY: -0.26, rotZ: 0.94, radius: 1.94, speed: 0.12 },
  robotics: {
    rotX: 0.6,
    rotY: 0.44,
    rotZ: -0.82,
    radius: 1.82,
    speed: -0.11,
  },
  programming: {
    rotX: 0.18,
    rotY: -0.52,
    rotZ: 0.42,
    radius: 1.86,
    speed: 0.13,
  },
};

function createGlowDotTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.3, "rgba(125, 211, 252, 0.85)");
    grad.addColorStop(0.7, "rgba(0, 153, 255, 0.2)");
    grad.addColorStop(1, "rgba(0, 153, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function TechStackCanvas({ tracks, activeTrack }: TechStackCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const activeTrackRef = useRef<StackTrackId | "all">(activeTrack);

  const badgeItems: ProjectedBadgeItem[] = tracks.flatMap((track) =>
    track.tools.map((tool) => ({
      key: `${track.id}-${tool}`,
      label: tool,
      trackId: track.id,
    })),
  );

  useEffect(() => {
    activeTrackRef.current = activeTrack;
  }, [activeTrack]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const accentRaw = window
      .getComputedStyle(document.documentElement)
      .getPropertyValue("--cy")
      .trim();
    const accentColor = new THREE.Color(accentRaw || "#0099ff");

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    const maxDpr = window.innerWidth < 768 ? 1.25 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.1, 8.1);

    const disposables: Array<{ dispose: () => void }> = [];
    const dotTexture = createGlowDotTexture();
    disposables.push(dotTexture);

    const cluster = new THREE.Group();
    scene.add(cluster);

    // 1. Center Multi-Track Core (Icosahedron glass shell + inner octahedron)
    const shellGeo = new THREE.IcosahedronGeometry(0.66, 0);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x051120,
      transparent: true,
      opacity: 0.9,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);

    const wireGeo = new THREE.EdgesGeometry(shellGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.85,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);

    const innerGeo = new THREE.OctahedronGeometry(0.32, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);

    const coreGroup = new THREE.Group();
    coreGroup.add(shellMesh, wireMesh, innerCore);
    cluster.add(coreGroup);
    disposables.push(shellGeo, shellMat, wireGeo, wireMat, innerGeo, innerMat);

    // 2. Subtle ambient particles
    const particleCount = 90;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const r = 1.05 + ((i * 37) % 100) * 0.012;
      const theta = i * 2.399963;
      const y = (((i * 53) % 100) / 50 - 1) * 1.4;
      const planeR = Math.sqrt(Math.max(0.2, r * r - y * y * 0.35));
      pPositions[i * 3] = Math.cos(theta) * planeR;
      pPositions[i * 3 + 1] = y;
      pPositions[i * 3 + 2] = Math.sin(theta) * planeR;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.055,
      map: dotTexture,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ambientDust = new THREE.Points(pGeo, pMat);
    disposables.push(pGeo, pMat);

    // 3. Build 3 Intersecting Track Orbits with small crisp 3D anchor spheres
    const nodeGeo = new THREE.SphereGeometry(0.05, 14, 14);
    disposables.push(nodeGeo);

    let runningBadgeIndex = 0;
    const assemblies: TrackOrbitAssembly[] = tracks.map((track) => {
      const preset = TRACK_ORBIT_PRESETS[track.id];
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.set(preset.rotX, preset.rotY, preset.rotZ);
      cluster.add(orbitGroup);

      const ringPts: THREE.Vector3[] = [];
      const segments = 96;
      for (let i = 0; i <= segments; i += 1) {
        const a = (i / segments) * Math.PI * 2;
        ringPts.push(
          new THREE.Vector3(
            Math.cos(a) * preset.radius,
            0,
            Math.sin(a) * preset.radius,
          ),
        );
      }
      const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
      const ringMat = new THREE.LineBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.45,
      });
      const ringLine = new THREE.Line(ringGeo, ringMat);
      orbitGroup.add(ringLine);
      disposables.push(ringGeo, ringMat);

      const isDenseTrack = track.tools.length > 6;
      const nodes: OrbitNode[] = track.tools.map((_, index) => {
        const badgeIndex = runningBadgeIndex;
        runningBadgeIndex += 1;

        const nodeMat = new THREE.MeshBasicMaterial({
          color: 0x9de0ff,
          transparent: true,
          opacity: 0.95,
        });
        const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
        orbitGroup.add(nodeMesh);
        disposables.push(nodeMat);

        const radialSpread = isDenseTrack ? ((index % 3) - 1) * 0.24 : 0;
        const heightSpread = isDenseTrack
          ? index % 2 === 0
            ? 0.28
            : -0.28
          : 0;

        return {
          mesh: nodeMesh,
          material: nodeMat,
          angleOffset: (index / track.tools.length) * Math.PI * 2,
          baseRadius: preset.radius,
          spreadRadius: preset.radius + radialSpread,
          yOffset: heightSpread,
          visibleInAll: index < 4,
          badgeIndex,
        };
      });

      return {
        id: track.id,
        group: orbitGroup,
        ringMaterial: ringMat,
        nodes,
        orbitSpeed: preset.speed,
        baseScale: 1,
      };
    });

    let stageWidth = 480;
    let stageHeight = 480;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let visible = true;
    let rafId = 0;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      stageWidth = Math.max(260, Math.round(rect.width));
      stageHeight = Math.max(260, Math.round(rect.height));
      renderer.setSize(stageWidth, stageHeight, false);
      camera.aspect = stageWidth / stageHeight;
      camera.updateProjectionMatrix();
    };

    const handlePointerDown = (event: PointerEvent) => {
      isDragging = true;
      prevX = event.clientX;
      prevY = event.clientY;
      stage.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDragging) return;
      const dx = event.clientX - prevX;
      const dy = event.clientY - prevY;
      prevX = event.clientX;
      prevY = event.clientY;
      velY = dx * 0.005;
      velX = dy * 0.0038;
      cluster.rotation.y += velY;
      cluster.rotation.x = THREE.MathUtils.clamp(
        cluster.rotation.x + velX,
        -0.75,
        0.75,
      );
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (stage.hasPointerCapture(event.pointerId)) {
        stage.releasePointerCapture(event.pointerId);
      }
    };

    const worldVec = new THREE.Vector3();
    const projectedVec = new THREE.Vector3();

    const updateFrame = (timeSec: number) => {
      if (!isDragging) {
        cluster.rotation.y += 0.0022 + velY;
        cluster.rotation.x = THREE.MathUtils.clamp(
          cluster.rotation.x + velX,
          -0.75,
          0.75,
        );
        velX *= 0.92;
        velY *= 0.92;
      }

      coreGroup.rotation.y = -timeSec * 0.42;
      coreGroup.rotation.x = Math.sin(timeSec * 0.5) * 0.24;
      innerCore.rotation.z = timeSec * 0.65;
      ambientDust.rotation.y = timeSec * 0.04;

      cluster.updateMatrixWorld(true);
      const selected = activeTrackRef.current;

      assemblies.forEach((assembly) => {
        const isMatch = selected === "all" || selected === assembly.id;
        const targetRingOpacity = isMatch
          ? selected === "all"
            ? 0.44
            : 0.8
          : 0.12;
        assembly.ringMaterial.opacity +=
          (targetRingOpacity - assembly.ringMaterial.opacity) * 0.1;

        const targetScale = isMatch ? (selected === "all" ? 1 : 1.06) : 0.94;
        assembly.baseScale += (targetScale - assembly.baseScale) * 0.08;
        assembly.group.scale.setScalar(assembly.baseScale);

        assembly.nodes.forEach((node) => {
          const angle = node.angleOffset + timeSec * assembly.orbitSpeed;
          const showBadge =
            selected === assembly.id ||
            (selected === "all" && node.visibleInAll);

          const activeRadius =
            selected === assembly.id ? node.spreadRadius : node.baseRadius;

          node.mesh.position.set(
            Math.cos(angle) * activeRadius,
            selected === assembly.id ? node.yOffset : 0,
            Math.sin(angle) * activeRadius,
          );
          node.mesh.updateWorldMatrix(true, false);
          node.mesh.getWorldPosition(worldVec);

          const depthFactor = THREE.MathUtils.clamp(
            (worldVec.z + 2.0) / 4.0,
            0,
            1,
          );
          node.material.opacity = isMatch
            ? showBadge
              ? 0.45 + depthFactor * 0.55
              : 0.16
            : 0.12;

          const labelEl = labelRefs.current[node.badgeIndex];
          if (labelEl) {
            projectedVec.copy(worldVec).project(camera);
            const screenX = (projectedVec.x * 0.5 + 0.5) * stageWidth;
            const screenY = (-projectedVec.y * 0.5 + 0.5) * stageHeight;
            const labelScale = isMatch
              ? 0.88 + depthFactor * 0.18
              : 0.78 + depthFactor * 0.1;
            const labelOpacity = showBadge
              ? isMatch
                ? 0.42 + depthFactor * 0.58
                : 0.14
              : 0;

            labelEl.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -130%) scale(${labelScale.toFixed(3)})`;
            labelEl.style.opacity = labelOpacity.toFixed(3);
            labelEl.style.zIndex = worldVec.z >= 0 ? "4" : "1";
          }
        });
      });
    };

    resize();
    updateFrame(0);
    renderer.render(scene, camera);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    visibilityObserver.observe(canvas);

    stage.addEventListener("pointerdown", handlePointerDown);
    stage.addEventListener("pointermove", handlePointerMove);
    stage.addEventListener("pointerup", handlePointerUp);
    stage.addEventListener("pointercancel", handlePointerUp);

    if (!reduce) {
      const clock = new THREE.Clock();
      const animate = () => {
        if (visible) {
          updateFrame(clock.getElapsedTime());
          renderer.render(scene, camera);
        }
        rafId = window.requestAnimationFrame(animate);
      };
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      stage.removeEventListener("pointerdown", handlePointerDown);
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerup", handlePointerUp);
      stage.removeEventListener("pointercancel", handlePointerUp);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
    };
  }, [tracks]);

  return (
    <div className="stack-stage" ref={stageRef}>
      <canvas className="stack-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="stack-labels" aria-hidden="true">
        {badgeItems.map((badge, index) => (
          <span
            key={badge.key}
            ref={(el) => {
              labelRefs.current[index] = el;
            }}
            className="stack-orbit-pill"
          >
            {badge.label}
          </span>
        ))}
      </div>
      <span className="stack-hint">Drag to rotate</span>
    </div>
  );
}
