"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const mesh = useRef<THREE.Points>(null);
  const count = 800;
  const posRef = useRef<THREE.BufferAttribute>(null);
  const colRef = useRef<THREE.BufferAttribute>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current || !mesh.current) return;
    initialized.current = true;

    const geo = mesh.current.geometry;
    const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
    const colAttr = geo.getAttribute("color") as THREE.BufferAttribute;

    const palette = [
      [0.369, 0.918, 0.831],
      [0.655, 0.545, 0.980],
      [1.0, 0.541, 0.298],
    ];

    const pos = posAttr.array as Float32Array;
    const col = colAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }, []);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.y = t * 0.02;
    mesh.current.rotation.x = Math.sin(t * 0.01) * 0.1;
  });

  const positions = useMemo(() => new Float32Array(count * 3), []);
  const colors = useMemo(() => new Float32Array(count * 3), []);

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          ref={posRef}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          ref={colRef}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ShootingStars() {
  const group = useRef<THREE.Group>(null);
  const stars = useRef<Array<{
    mesh: THREE.Mesh;
    velocity: THREE.Vector3;
    life: number;
    maxLife: number;
  }>>([]);

  useFrame((_, delta) => {
    if (!group.current) return;

    // Spawn
    if (Math.random() < 0.008) {
      const geo = new THREE.SphereGeometry(0.015, 8, 8);
      const mat = new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 1 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 10,
        Math.random() * 5 + 2,
        (Math.random() - 0.5) * 5
      );
      group.current.add(mesh);
      stars.current.push({
        mesh,
        velocity: new THREE.Vector3(3 + Math.random() * 2, -1 - Math.random(), 0),
        life: 1,
        maxLife: 1,
      });
    }

    // Update
    for (let i = stars.current.length - 1; i >= 0; i--) {
      const s = stars.current[i];
      s.mesh.position.addScaledVector(s.velocity, delta);
      s.life -= delta * 0.8;
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, s.life);
      if (s.life <= 0) {
        group.current.remove(s.mesh);
        s.mesh.geometry.dispose();
        (s.mesh.material as THREE.Material).dispose();
        stars.current.splice(i, 1);
      }
    }
  });

  return <group ref={group} />;
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Particles />
        <ShootingStars />
      </Canvas>
    </div>
  );
}
