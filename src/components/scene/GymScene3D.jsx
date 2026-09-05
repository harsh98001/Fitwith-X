import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function makeDumbbell(color) {
  const group = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({
    color: 0x9aa3b5,
    metalness: 0.95,
    roughness: 0.18,
  });
  const rubber = new THREE.MeshStandardMaterial({
    color,
    metalness: 0.35,
    roughness: 0.4,
    emissive: color,
    emissiveIntensity: 0.35,
  });

  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 24), metal);
  bar.rotation.z = Math.PI / 2;
  group.add(bar);

  [-1.05, 1.05].forEach((x) => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.18, 32), rubber);
    plate.rotation.z = Math.PI / 2;
    plate.position.x = x;
    group.add(plate);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 24), metal);
    inner.rotation.z = Math.PI / 2;
    inner.position.x = x + (x > 0 ? 0.16 : -0.16);
    group.add(inner);
  });

  return group;
}

function makePlateStack() {
  const group = new THREE.Group();
  const sizes = [0.7, 0.58, 0.46, 0.36];
  const colors = [0xff2a5f, 0x00f0ff, 0xffaa00, 0x00ff66];
  sizes.forEach((r, i) => {
    const mat = new THREE.MeshStandardMaterial({
      color: colors[i],
      metalness: 0.4,
      roughness: 0.35,
      emissive: colors[i],
      emissiveIntensity: 0.22,
    });
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.08, 32), mat);
    plate.position.y = 0.04 + i * 0.09;
    group.add(plate);
  });
  return group;
}

export default function GymScene3D({
  mode = "full",
  accentStation = "platform",
  className = "",
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = mode === "compact" || mode === "hero";
    const width = () => mount.clientWidth || 640;
    const height = () => Math.max(mount.clientHeight || 360, compact ? 220 : 320);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2));
    renderer.setSize(width(), height());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050608, compact ? 0.055 : 0.032);

    const camera = new THREE.PerspectiveCamera(42, width() / height(), 0.1, 80);
    camera.position.set(compact ? 4.2 : 6.4, compact ? 2.4 : 3.4, compact ? 5.2 : 7.2);

    scene.add(new THREE.AmbientLight(0x6a7388, 0.45));

    const volt = new THREE.PointLight(0x00f0ff, 18, 18, 2);
    volt.position.set(-4, 4.2, 3);
    scene.add(volt);
    const magenta = new THREE.PointLight(0xff2a5f, 16, 16, 2);
    magenta.position.set(4.5, 3.6, -2);
    scene.add(magenta);
    const lime = new THREE.SpotLight(0x00ff66, 8, 20, Math.PI / 7, 0.4, 1);
    lime.position.set(0, 7, 2);
    lime.target.position.set(0, 0, 0);
    scene.add(lime);
    scene.add(lime.target);

    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0e16,
      metalness: 0.7,
      roughness: 0.35,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const grid = new THREE.GridHelper(16, 32, 0x00f0ff, 0x1a2233);
    grid.material.transparent = true;
    grid.material.opacity = 0.35;
    scene.add(grid);

    const ringGeo = new THREE.TorusGeometry(3.4, 0.035, 12, 80);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.04;
    scene.add(ring);
    const ring2 = ring.clone();
    ring2.scale.setScalar(1.28);
    ring2.material = new THREE.MeshBasicMaterial({ color: 0xff2a5f });
    scene.add(ring2);

    const dumbbell = makeDumbbell(0x00f0ff);
    dumbbell.position.set(0, 1.35, 0);
    scene.add(dumbbell);

    const dumbbellB = makeDumbbell(0xff2a5f);
    dumbbellB.position.set(-2.4, 0.7, 1.4);
    dumbbellB.scale.setScalar(0.72);
    scene.add(dumbbellB);

    const plates = makePlateStack();
    plates.position.set(2.6, 0, -0.8);
    scene.add(plates);

    const rackMat = new THREE.MeshStandardMaterial({
      color: 0x151924,
      metalness: 0.8,
      roughness: 0.25,
    });
    const postGeo = new THREE.BoxGeometry(0.12, 2.4, 0.12);
    [-1.8, 1.8].forEach((x) => {
      const post = new THREE.Mesh(postGeo, rackMat);
      post.position.set(x, 1.2, -2.4);
      scene.add(post);
    });
    const cross = new THREE.Mesh(new THREE.BoxGeometry(3.72, 0.1, 0.1), rackMat);
    cross.position.set(0, 2.2, -2.4);
    scene.add(cross);
    const bar2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 3.4, 16),
      new THREE.MeshStandardMaterial({ color: 0xc9d0dc, metalness: 1, roughness: 0.12 })
    );
    bar2.rotation.z = Math.PI / 2;
    bar2.position.set(0, 1.55, -2.25);
    scene.add(bar2);

    const particleCount = compact ? 180 : 420;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = Math.random() * 6;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0x00f0ff,
        size: 0.035,
        transparent: true,
        opacity: 0.7,
      })
    );
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    function onPointer(e) {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }
    mount.addEventListener("pointermove", onPointer);

    let raf = 0;
    const clock = new THREE.Clock();

    function tick() {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      if (!reduced) {
        dumbbell.rotation.y = t * 0.55;
        dumbbell.position.y = 1.35 + Math.sin(t * 1.4) * 0.12;
        dumbbellB.rotation.y = -t * 0.7;
        plates.rotation.y = t * 0.25;
        particles.rotation.y = t * 0.04;
        ring.rotation.z = t * 0.15;
        ring2.rotation.z = -t * 0.1;
        volt.intensity = 16 + Math.sin(t * 2) * 3;
        magenta.intensity = 14 + Math.cos(t * 1.6) * 3;
      }

      const camTarget = new THREE.Vector3(
        6.2 + pointer.x * 1.4,
        3.2 + pointer.y * 0.6,
        7.0
      );
      if (compact) camTarget.set(4.0 + pointer.x * 0.8, 2.3, 5.1);
      camera.position.lerp(camTarget, 0.04);
      camera.lookAt(0, 0.9, 0);
      renderer.render(scene, camera);
    }
    tick();

    function onResize() {
      const w = width();
      const h = height();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mount.removeEventListener("pointermove", onPointer);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [mode]);

  return (
    <div
      ref={mountRef}
      className={`gym-scene-3d gym-scene-3d--${mode} ${className}`}
      data-station={accentStation}
      aria-hidden="true"
    />
  );
}
