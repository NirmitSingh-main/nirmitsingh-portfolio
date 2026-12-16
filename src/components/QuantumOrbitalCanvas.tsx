"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function QuantumOrbitalCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMode, setReducedMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setReducedMode(true);
      return;
    }

    const isSmallScreen = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSmallScreen,
        alpha: true,
        powerPreference: isSmallScreen ? "default" : "high-performance",
      });
    } catch {
      setReducedMode(true);
      return;
    }

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 340;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, isSmallScreen ? 6.6 : 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner Quantum Polyhedral Lattice (lighter detail on mobile)
    const coreGeo = new THREE.IcosahedronGeometry(1.18, isSmallScreen ? 1 : 2);
    const coreWireGeo = new THREE.WireframeGeometry(coreGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: 0x7757e8,
      transparent: true,
      opacity: 0.46,
    });
    const coreMesh = new THREE.LineSegments(coreWireGeo, coreMat);
    rootGroup.add(coreMesh);

    // Inner glowing nucleus
    const nucleusGeo = new THREE.OctahedronGeometry(0.42, 1);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0xff5638,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
    rootGroup.add(nucleusMesh);

    // 2. Three Tilted Orbital Harmonics
    const ringConfigs = [
      { radius: 1.85, tube: 0.013, color: 0x7757e8, rotX: 1.15, rotY: 0.4, speed: 0.35 },
      { radius: 2.18, tube: 0.011, color: 0xff5638, rotX: -0.75, rotY: 0.9, speed: -0.26 },
      { radius: 2.48, tube: 0.01, color: 0xc6e86b, rotX: 0.42, rotY: -0.65, speed: 0.18 },
    ];

    const rings: { mesh: THREE.Mesh; node: THREE.Mesh; radius: number; speed: number }[] = [];
    const ringGeos: THREE.BufferGeometry[] = [];
    const ringMats: THREE.Material[] = [];

    const tubularSegments = isSmallScreen ? 76 : 140;

    ringConfigs.forEach((cfg, idx) => {
      const torusGeo = new THREE.TorusGeometry(
        cfg.radius,
        cfg.tube,
        10,
        tubularSegments
      );
      const torusMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: idx === 2 ? 0.32 : 0.72,
      });
      const ring = new THREE.Mesh(torusGeo, torusMat);
      ring.rotation.set(cfg.rotX, cfg.rotY, 0);

      const nodeGeo = new THREE.SphereGeometry(0.068, 12, 12);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0xc6e86b : idx === 1 ? 0xff5638 : 0x7757e8,
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(cfg.radius, 0, 0);
      ring.add(node);

      rootGroup.add(ring);
      rings.push({ mesh: ring, node, radius: cfg.radius, speed: cfg.speed });
      ringGeos.push(torusGeo, nodeGeo);
      ringMats.push(torusMat, nodeMat);
    });

    // 3. Probability Cloud Particle Field (480 lightweight points on mobile, 1,600 on desktop)
    const particleCount = isSmallScreen ? 480 : 1600;
    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0xf5f0e8),
      new THREE.Color(0x7757e8),
      new THREE.Color(0xff5638),
      new THREE.Color(0xc6e86b),
    ];

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const shell = i % 3 === 0 ? 1.55 : i % 3 === 1 ? 2.15 : 2.68;
      const r = shell + (Math.random() - 0.5) * 0.36;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isSmallScreen ? 0.044 : 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      sizeAttenuation: true,
    });

    const particleCloud = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleCloud);

    // Smooth pointer / touch state
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let pulseImpulse = 0;

    const updatePointerFromClient = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      targetPointer.x = Math.max(-1.2, Math.min(1.2, nx));
      targetPointer.y = Math.max(-1.2, Math.min(1.2, ny));
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
    };

    const handlePointerDown = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
      pulseImpulse = 1.0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;
      pulseImpulse *= 0.94;

      rootGroup.rotation.y = t * 0.14 + currentPointer.x * 0.55;
      rootGroup.rotation.x = Math.sin(t * 0.35) * 0.16 - currentPointer.y * 0.42;

      coreMesh.rotation.y = -t * 0.22;
      coreMesh.rotation.z = t * 0.15;

      nucleusMesh.rotation.x = t * 0.5;
      nucleusMesh.rotation.y = t * 0.65;
      const nScale = 1 + Math.sin(t * 2.2) * 0.08 + pulseImpulse * 0.32;
      nucleusMesh.scale.setScalar(nScale);

      rings.forEach((r, idx) => {
        r.mesh.rotation.z += r.speed * 0.008;
        const angle = t * (0.9 + idx * 0.3) * Math.sign(r.speed);
        r.node.position.set(
          Math.cos(angle) * r.radius,
          Math.sin(angle) * r.radius,
          0
        );
      });

      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3;
        const bx = basePositions[ix];
        const by = basePositions[ix + 1];
        const bz = basePositions[ix + 2];
        const wave =
          1 +
          0.045 * Math.sin(t * 1.4 + bx * 1.8 + by * 1.5) +
          pulseImpulse * 0.16 * Math.sin(bz * 3.0 + t * 5.0);
        arr[ix] = bx * wave;
        arr[ix + 1] = by * wave;
        arr[ix + 2] = bz * wave;
      }
      posAttr.needsUpdate = true;
      particleCloud.rotation.y = t * 0.07;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointerdown", handlePointerDown);

      coreGeo.dispose();
      coreWireGeo.dispose();
      coreMat.dispose();
      nucleusGeo.dispose();
      nucleusMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      ringMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  if (reducedMode) {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center"
        aria-label="Quantum orbital harmonic visualization"
      >
        <svg
          viewBox="0 0 400 400"
          className="h-full max-h-[340px] w-full max-w-[340px]"
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="142"
            stroke="#F5F0E8"
            strokeOpacity="0.2"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="154"
            ry="64"
            transform="rotate(-24 200 200)"
            stroke="#7757E8"
            strokeWidth="1.6"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="154"
            ry="64"
            transform="rotate(32 200 200)"
            stroke="#FF5638"
            strokeWidth="1.6"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="116"
            ry="116"
            stroke="#C6E86B"
            strokeOpacity="0.4"
          />
          <circle cx="200" cy="200" r="22" fill="#FF5638" fillOpacity="0.92" />
          <circle cx="336" cy="140" r="6" fill="#C6E86B" stroke="#110D17" />
          <circle cx="88" cy="268" r="5" fill="#7757E8" />
          <circle cx="255" cy="96" r="4" fill="#F5F0E8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="view"
      data-cursor-label="Pulse"
      title="Tap or click to excite orbital harmonic field"
      className="h-full w-full cursor-pointer touch-pan-y"
      aria-label="Interactive 3D quantum-orbital manifold"
    />
  );
}
