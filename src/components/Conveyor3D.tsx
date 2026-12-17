'use client';
import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, Grid } from '@react-three/drei';
import * as THREE from 'three';

/* A roller conveyor built from primitives: rails, legs, 27 spinning rollers, a drive motor,
   two sensor posts with glowing heads, and four crates that loop along the line. */

const LEN = 8.4, HALF = LEN / 2, PITCH = 0.3, W = 0.9;
const rail = new THREE.MeshStandardMaterial({ color: '#3f6bff', metalness: .4, roughness: .35 });
const railDark = new THREE.MeshStandardMaterial({ color: '#1d2f66', metalness: .6, roughness: .45 });
const steel = new THREE.MeshStandardMaterial({ color: '#e3e8f3', metalness: .45, roughness: .3 });
const leg = new THREE.MeshStandardMaterial({ color: '#243052', metalness: .3, roughness: .65 });
const amber = new THREE.MeshStandardMaterial({ color: '#ffbf3c', roughness: .55, metalness: .05 });
const amberDark = new THREE.MeshStandardMaterial({ color: '#d99a1e', roughness: .6 });
const glow = new THREE.MeshStandardMaterial({ color: '#ffbf3c', emissive: '#ffbf3c', emissiveIntensity: 2.2 });

function Rollers({ speed }: { speed: number }) {
  const group = useRef<THREE.Group>(null);
  const n = Math.floor(LEN / PITCH) - 1;
  useFrame((_, dt) => { group.current?.children.forEach((g) => { (g.children[0] as THREE.Mesh).rotation.y += dt * speed * 4; }); });
  const geo = useMemo(() => new THREE.CylinderGeometry(0.085, 0.085, W * 2 - 0.1, 20), []);
  return (
    <group ref={group}>
      {Array.from({ length: n }, (_, i) => (
        <group key={i} position={[-HALF + PITCH * (i + 1), 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={geo} material={steel} castShadow />
        </group>
      ))}
    </group>
  );
}

function Crates({ speed }: { speed: number }) {
  const ref = useRef<THREE.Group>(null);
  const sizes = useMemo(() => [[0.62, 0.5, 0.58], [0.5, 0.62, 0.5], [0.7, 0.42, 0.6], [0.55, 0.55, 0.55]] as [number, number, number][], []);
  const pos = useRef(sizes.map((_, i) => -HALF - 0.6 + i * 2.3));
  useFrame((state, dt) => {
    const g = ref.current; if (!g) return;
    g.children.forEach((m, i) => {
      pos.current[i] += dt * speed; if (pos.current[i] > HALF + 0.6) pos.current[i] = -HALF - 0.6;
      m.position.x = pos.current[i];
      m.position.y = 0.15 + sizes[i][1] / 2 + Math.sin(state.clock.elapsedTime * 9 + i) * 0.006;
    });
  });
  return (
    <group ref={ref}>
      {sizes.map((s, i) => (
        <group key={i}>
          <mesh material={amber} castShadow><boxGeometry args={s} /></mesh>
          <mesh material={amberDark} position={[0, 0, s[2] / 2 + 0.001]}><boxGeometry args={[s[0] * .5, s[1] * .12, 0.002]} /></mesh>
          <mesh material={amberDark} position={[0, 0, -s[2] / 2 - 0.001]}><boxGeometry args={[s[0] * .5, s[1] * .12, 0.002]} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Frame() {
  const legsX = [-3.6, -1.2, 1.2, 3.6];
  return (
    <group>
      {[W, -W].map((z) => (
        <group key={z}>
          <mesh material={rail} position={[0, 0.06, z]} castShadow receiveShadow><boxGeometry args={[LEN, 0.1, 0.14]} /></mesh>
          <mesh material={railDark} position={[0, -0.12, z * 1.06]}><boxGeometry args={[LEN, 0.3, 0.05]} /></mesh>
          {legsX.map((x) => <mesh key={x} material={leg} position={[x, -0.95, z]} castShadow><boxGeometry args={[0.12, 1.65, 0.12]} /></mesh>)}
          {legsX.map((x) => <mesh key={'f' + x} material={leg} position={[x, -1.76, z]}><boxGeometry args={[0.36, 0.04, 0.24]} /></mesh>)}
        </group>
      ))}
      {legsX.map((x) => <mesh key={'b' + x} material={leg} position={[x, -1.2, 0]}><boxGeometry args={[0.08, 0.08, W * 2]} /></mesh>)}
      {/* drive motor */}
      <mesh material={rail} position={[HALF - 0.5, -0.35, -W - 0.42]} castShadow><boxGeometry args={[0.55, 0.42, 0.5]} /></mesh>
      <mesh material={steel} position={[HALF - 0.5, -0.35, -W - 0.1]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.2, 16]} /></mesh>
      {/* sensor posts */}
      {[-1.6, 1.9].map((x) => (
        <group key={x} position={[x, 0.1, W + 0.08]}>
          <mesh material={steel}><cylinderGeometry args={[0.02, 0.02, 1.0, 8]} /></mesh>
          <mesh material={glow} position={[0, 0.55, 0]}><sphereGeometry args={[0.06, 16, 16]} /></mesh>
          <pointLight position={[0, 0.6, 0]} color="#ffbf3c" intensity={1.2} distance={2.5} />
        </group>
      ))}
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = ref.current; if (!g) return;
    const tx = state.pointer.x * 0.22, ty = -state.pointer.y * 0.08;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.7 + tx, 2.5, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.1 + ty, 2.5, dt);
  });
  return <group ref={ref} rotation={[0.1, -0.7, 0]}>{children}</group>;
}

export default function Conveyor3D({ reduce = false }: { reduce?: boolean }) {
  const speed = reduce ? 0 : 1.15;
  return (
    <div className="r3f">
      <Canvas shadows dpr={[1, 1.8]} camera={{ position: [0, 4.6, 15], fov: 25 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
        <ambientLight intensity={0.5} />
        <hemisphereLight args={['#cfd9ff', '#0a1030', 0.9]} />
        <directionalLight position={[5, 9, 4]} intensity={2.6} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0002} />
        <pointLight position={[-5, 3, -4]} color="#3f6bff" intensity={14} distance={16} />
        <pointLight position={[5, 1, 5]} color="#7c9bff" intensity={6} distance={12} />
        <Rig>
          <Float speed={reduce ? 0 : 1.2} rotationIntensity={0.06} floatIntensity={0.25}>
            <group position={[0, 0.3, 0]}>
              <Frame />
              <Rollers speed={speed} />
              <Crates speed={speed} />
            </group>
          </Float>
          <ContactShadows position={[0, -1.48, 0]} opacity={0.6} scale={16} blur={2.4} far={3} color="#000a2a" />
          <Grid position={[0, -1.49, 0]} args={[30, 30]} cellSize={0.6} cellThickness={0.6} cellColor="#1a2748" sectionSize={3} sectionThickness={1} sectionColor="#2b3f7a" fadeDistance={16} fadeStrength={1.6} infiniteGrid />
        </Rig>
      </Canvas>
    </div>
  );
}
