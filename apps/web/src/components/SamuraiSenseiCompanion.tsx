"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const QUOTES = [
  { ja: "継続は力なり！", id: "Putar 3D & ayo latihan!" },
  { ja: "日々前進しよう！", id: "Sedikit demi sedikit!" },
  { ja: "合格を目指そう！", id: "Fokus target JLPT & SSW!" },
  { ja: "一文字ずつ！", id: "Satu kanji tiap hari!" },
];

interface SamuraiSenseiCompanionProps {
  /** "floating" = bebas di kiri atas tanpa kotak; "pointing" = menunjuk pop-up aktif */
  mode?: "floating" | "pointing";
  pointingLabel?: string;
}

export function SamuraiSenseiCompanion({
  mode = "floating",
  pointingLabel,
}: SamuraiSenseiCompanionProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const handleTap = () => {
    setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let disposed = false;

    try {
      const width = container.clientWidth || 160;
      const height = container.clientHeight || 160;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
      camera.position.set(0.25, 1.15, 3.15);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Warm studio lighting matching Japanese editorial theme
      scene.add(new THREE.AmbientLight(0xfff6ea, 1.55));
      const keyLight = new THREE.DirectionalLight(0xfff2dc, 2.2);
      keyLight.position.set(3, 5, 4);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0x08665b, 1.1);
      rimLight.position.set(-4, 2, -2);
      scene.add(rimLight);
      const fillLight = new THREE.DirectionalLight(0xcc785c, 0.85);
      fillLight.position.set(0, -1, 3);
      scene.add(fillLight);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.target.set(0, 0.88, 0);
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.6;

      let samuraiRoot: THREE.Object3D | null = null;
      let headObj: THREE.Object3D | null = null;
      let torsoObj: THREE.Object3D | null = null;
      let rightArmObj: THREE.Object3D | null = null;

      const loader = new GLTFLoader();
      loader.load(
        "/models/samurai-sensei.glb",
        (gltf) => {
          if (disposed) return;
          samuraiRoot = gltf.scene;
          samuraiRoot.position.set(0, 0.02, 0);
          scene.add(samuraiRoot);
          headObj = samuraiRoot.getObjectByName("Head") ?? null;
          torsoObj = samuraiRoot.getObjectByName("Torso") ?? null;
          rightArmObj = samuraiRoot.getObjectByName("RightArm") ?? null;
        },
        undefined,
        () => {
          if (!disposed) setWebglFailed(true);
        }
      );

      const ro = new ResizeObserver(() => {
        if (!renderer || !container) return;
        const w = container.clientWidth || 160;
        const h = container.clientHeight || 160;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(container);

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        if (samuraiRoot) {
          samuraiRoot.position.y = Math.sin(t * 2.0) * 0.035;
        }
        if (torsoObj) {
          torsoObj.rotation.x = Math.sin(t * 2.0) * 0.03;
        }
        if (headObj) {
          headObj.rotation.y = Math.sin(t * 1.1) * 0.14;
          headObj.rotation.z = Math.sin(t * 0.8) * 0.04;
        }
        if (rightArmObj) {
          if (modeRef.current === "pointing") {
            // Raise and point right arm toward the opened pop-up
            rightArmObj.rotation.x = -0.75 + Math.sin(t * 3.5) * 0.12;
            rightArmObj.rotation.z = -0.85 + Math.cos(t * 3.5) * 0.08;
          } else {
            rightArmObj.rotation.x = Math.sin(t * 1.8) * 0.12;
            rightArmObj.rotation.z = Math.sin(t * 1.2) * 0.06;
          }
        }

        controls.update();
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        ro.disconnect();
        controls.dispose();
        renderer?.dispose();
      };
    } catch {
      setWebglFailed(true);
    }
  }, []);

  const q = QUOTES[quoteIdx];
  const isPointing = mode === "pointing";

  return (
    <div
      className={`pointer-events-none fixed top-2 left-2 flex items-center gap-1 select-none sm:top-3 sm:left-3 print:hidden ${
        isPointing ? "z-[60]" : "z-40"
      }`}
    >
      {/* Transparent 3D GLB Canvas (zero box, 360° rotatable) */}
      <div
        title="Geser untuk putar Samurai 3D 360°"
        className="pointer-events-auto relative h-28 w-28 cursor-grab active:cursor-grabbing sm:h-36 sm:w-36 lg:h-40 lg:w-40"
      >
        {webglFailed ? (
          <img
            src="/images/samurai-sensei-mascot.png"
            alt="Samurai Sensei 3D"
            className="h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(25,39,65,0.28)]"
          />
        ) : (
          <div ref={mountRef} className="h-full w-full" />
        )}
      </div>

      {/* Organic Callout Pill beside the 3D Samurai */}
      <button
        type="button"
        onClick={handleTap}
        className={`pointer-events-auto -ml-2 max-w-[190px] rounded-full px-3 py-1.5 text-left text-[11px] shadow-lg backdrop-blur-md transition hover:scale-105 ${
          isPointing
            ? "bg-[#FAF9F5]/95 text-[#141413] ring-1 ring-[#CC785C]/45"
            : "bg-[#192741]/85 text-white ring-1 ring-white/20"
        }`}
      >
        {isPointing ? (
          <div className="flex items-center gap-1.5 font-extrabold text-[#08665B]">
            <span className="truncate">{pointingLabel}</span>
            <span className="inline-block text-sm leading-none">👉</span>
          </div>
        ) : (
          <div>
            <div className="font-extrabold text-[#F6C48B]">{q.ja}</div>
            <div className="text-[10px] text-white/90">{q.id}</div>
          </div>
        )}
      </button>
    </div>
  );
}
