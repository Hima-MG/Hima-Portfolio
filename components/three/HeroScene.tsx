"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Connected-systems composition: a faceted core, a shell of nodes, links between neighbours, and orbit rings. */
function System({ count, still }: { count: number; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);

  const { nodes, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      const R = 1.9 + Math.sin(i * 1.7) * 0.18;
      pts.push(new THREE.Vector3(Math.cos(t) * r * R, y * R, Math.sin(t) * r * R));
    }
    const seg: number[] = [];
    pts.forEach((a, i) => {
      pts
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((o) => o.j > i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 2)
        .forEach(({ j }) => seg.push(a.x, a.y, a.z, pts[j].x, pts[j].y, pts[j].z));
    });
    // a few long "data paths" through the core
    for (let k = 0; k < 6; k++) {
      const a = pts[(k * 7) % count], b = pts[(k * 13 + 5) % count];
      seg.push(a.x, a.y, a.z, 0, 0, 0, 0, 0, 0, b.x, b.y, b.z);
    }
    return { nodes: pts, lines: new Float32Array(seg) };
  }, [count]);

  const inst = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = inst.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    nodes.forEach((p, i) => {
      const s = i % 9 === 0 ? 1.8 : 1;
      m.compose(p, new THREE.Quaternion(), new THREE.Vector3(s, s, s));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [nodes]);

  useFrame((state, dt) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    const spin = still ? 0 : dt;
    group.current.rotation.y += spin * 0.12;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.35, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, x * 0.2, 0.05);
    if (core.current) {
      core.current.rotation.x -= spin * 0.2;
      core.current.rotation.y -= spin * 0.3;
    }
    if (rings.current) rings.current.children.forEach((r, i) => (r.rotation.z += spin * (0.15 + i * 0.08) * (i % 2 ? -1 : 1)));
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial color="#DCEAFF" roughness={0.25} metalness={0.15} flatShading />
      </mesh>
      <mesh scale={1.02}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#6C9FF5" wireframe transparent opacity={0.45} />
      </mesh>
      <instancedMesh ref={inst} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#151A23" />
      </instancedMesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#6C9FF5" transparent opacity={0.35} />
      </lineSegments>
      <group ref={rings}>
        {[2.45, 2.8, 3.15].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + i * 0.35, i * 0.5, 0]}>
            <torusGeometry args={[r, 0.004, 6, 160]} />
            <meshBasicMaterial color={i === 1 ? "#6C9FF5" : "#151A23"} transparent opacity={i === 1 ? 0.6 : 0.15} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene({ mobile, still }: { mobile: boolean; still: boolean }) {
  return (
    <Canvas
      dpr={mobile ? 1 : [1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
      aria-hidden
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#6C9FF5" />
      <System count={mobile ? 48 : 90} still={still} />
    </Canvas>
  );
}
