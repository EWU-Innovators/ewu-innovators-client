"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroThreeTechWaveCanvasProps {
  heroRef: React.RefObject<HTMLElement | null>;
}

interface WaveRibbon {
  line: THREE.Line;
  positions: Float32Array;
  baseY: number;
  baseZ: number;
  amp: number;
  freq: number;
  speed: number;
  phase: number;
}

function createNodeGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const half = size / 2;
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.25, "rgba(130, 215, 255, 0.9)");
    gradient.addColorStop(0.65, "rgba(0, 153, 255, 0.25)");
    gradient.addColorStop(1, "rgba(0, 153, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function HeroThreeTechWaveCanvas({
  heroRef,
}: HeroThreeTechWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const accentRaw = window
      .getComputedStyle(document.documentElement)
      .getPropertyValue("--cy")
      .trim();
    const accentColor = new THREE.Color(accentRaw || "#0099ff");
    const paleBlue = new THREE.Color(0x8cd6ff);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03070c, 0.052);

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0.9, 9.2);

    const disposables: Array<{ dispose: () => void }> = [];
    const nodeTexture = createNodeGlowTexture();
    disposables.push(nodeTexture);

    // 1. Multi-Layered Flowing 3D Tech Wave Ribbons
    const ribbonCount = 11;
    const segments = 140;
    const spanWidth = 24;
    const ribbons: WaveRibbon[] = [];

    const crestNodeCount = ribbonCount * 16;
    const crestPositions = new Float32Array(crestNodeCount * 3);

    for (let r = 0; r < ribbonCount; r += 1) {
      const ratio = r / (ribbonCount - 1);
      const positions = new Float32Array((segments + 1) * 3);
      for (let i = 0; i <= segments; i += 1) {
        const x = (i / segments - 0.5) * spanWidth;
        positions[i * 3] = x;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const lineColor = accentColor.clone().lerp(paleBlue, ratio * 0.45);
      const mat = new THREE.LineBasicMaterial({
        color: lineColor,
        transparent: true,
        opacity: 0.16 + (1 - Math.abs(ratio - 0.5) * 2) * 0.42,
      });

      disposables.push(geo, mat);

      const line = new THREE.Line(geo, mat);
      scene.add(line);

      ribbons.push({
        line,
        positions,
        baseY: -0.75 + (ratio - 0.5) * 1.15,
        baseZ: -4.2 + ratio * 5.2,
        amp: 0.42 + (1 - Math.abs(ratio - 0.5) * 2) * 0.48,
        freq: 0.38 + (r % 4) * 0.09,
        speed: 0.72 + ratio * 0.55,
        phase: r * 0.58,
      });
    }

    // 2. Glowing Data Nodes Riding the Wave Crests
    const crestGeo = new THREE.BufferGeometry();
    const crestAttr = new THREE.BufferAttribute(crestPositions, 3);
    crestGeo.setAttribute("position", crestAttr);

    const crestMat = new THREE.PointsMaterial({
      color: 0xaee3ff,
      size: 0.14,
      map: nodeTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(crestGeo, crestMat);

    const crestNodes = new THREE.Points(crestGeo, crestMat);
    scene.add(crestNodes);

    // 3. Perspective Cyber Horizon Grid Below
    const gridGeo = new THREE.PlaneGeometry(34, 18, 44, 24);
    gridGeo.rotateX(-Math.PI * 0.46);
    const gridMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      wireframe: true,
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
    });
    disposables.push(gridGeo, gridMat);

    const gridFloor = new THREE.Mesh(gridGeo, gridMat);
    gridFloor.position.set(0, -2.55, -2.2);
    scene.add(gridFloor);

    // 4. Subtle Ambient Vertical Signal Pulses
    const pulseCount = 48;
    const pulsePositions = new Float32Array(pulseCount * 3);
    for (let i = 0; i < pulseCount; i += 1) {
      pulsePositions[i * 3] = (Math.random() - 0.5) * 20;
      pulsePositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      pulsePositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
    }
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(pulsePositions, 3),
    );
    const pulseMat = new THREE.PointsMaterial({
      color: accentColor,
      size: 0.095,
      map: nodeTexture,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(pulseGeo, pulseMat);
    const pulses = new THREE.Points(pulseGeo, pulseMat);
    scene.add(pulses);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let visible = true;
    let rafId = 0;

    const resize = () => {
      const width = hero.clientWidth || window.innerWidth;
      const height = hero.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      targetMouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseY = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const updateScene = (timeSec: number) => {
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      camera.position.x = mouseX * 0.9;
      camera.position.y = 0.9 + mouseY * 0.5;
      camera.lookAt(0, -0.35, -1.2);

      const pointerWorldX = mouseX * 8.5;
      const pointerBoost = mouseY * 0.55;
      let nodeIndex = 0;

      for (let r = 0; r < ribbons.length; r += 1) {
        const ribbon = ribbons[r];
        const pos = ribbon.positions;

        for (let i = 0; i <= segments; i += 1) {
          const idx = i * 3;
          const x = pos[idx];

          const primaryWave =
            Math.sin(x * ribbon.freq + timeSec * ribbon.speed + ribbon.phase) *
            ribbon.amp;
          const harmonicWave =
            Math.cos(
              x * (ribbon.freq * 1.9) -
                timeSec * (ribbon.speed * 0.8) +
                ribbon.phase * 1.4,
            ) *
            (ribbon.amp * 0.36);

          const cursorInfluence =
            Math.exp(-Math.pow((x - pointerWorldX) * 0.35, 2)) *
            (0.65 + pointerBoost);

          const y = ribbon.baseY + primaryWave + harmonicWave + cursorInfluence;
          const z =
            ribbon.baseZ +
            Math.sin(x * 0.28 + timeSec * 0.5 + ribbon.phase) * 0.32;

          pos[idx + 1] = y;
          pos[idx + 2] = z;

          if (i % 9 === 4 && nodeIndex < crestNodeCount) {
            crestPositions[nodeIndex * 3] = x;
            crestPositions[nodeIndex * 3 + 1] = y;
            crestPositions[nodeIndex * 3 + 2] = z;
            nodeIndex += 1;
          }
        }

        const attr = ribbon.line.geometry.attributes
          .position as THREE.BufferAttribute;
        attr.needsUpdate = true;
      }

      crestAttr.needsUpdate = true;
      gridFloor.position.z = -2.2 + ((timeSec * 0.45) % 0.75);
      pulses.rotation.y = timeSec * 0.025 + mouseX * 0.05;
    };

    resize();
    updateScene(0);
    renderer.render(scene, camera);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(hero);

    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    visibilityObserver.observe(canvas);

    hero.addEventListener("pointermove", handlePointerMove);

    if (!reduce) {
      const clock = new THREE.Clock();
      const animate = () => {
        if (visible) {
          updateScene(clock.getElapsedTime());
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
      hero.removeEventListener("pointermove", handlePointerMove);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
    };
  }, [heroRef]);

  return <canvas id="cv" ref={canvasRef} aria-hidden="true" />;
}
