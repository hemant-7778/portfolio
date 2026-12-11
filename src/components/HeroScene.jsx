import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function OrbitalScene() {
  const core = useRef();
  const orbit = useRef();
  const accents = useRef();

  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.12;
      core.current.rotation.x = THREE.MathUtils.damp(
        core.current.rotation.x,
        state.pointer.y * 0.12,
        2,
        delta,
      );
      core.current.position.x = THREE.MathUtils.damp(
        core.current.position.x,
        state.pointer.x * 0.16,
        2,
        delta,
      );
    }
    if (orbit.current) orbit.current.rotation.z += delta * 0.08;
    if (accents.current) accents.current.rotation.z -= delta * 0.055;
  });

  return (
    <group>
      <Float speed={1.15} rotationIntensity={0.12} floatIntensity={0.3}>
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[1.05, 4]} />
            <meshPhysicalMaterial
              color="#172554"
              emissive="#1d4ed8"
              emissiveIntensity={0.45}
              metalness={0.58}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.12}
            />
          </mesh>
          <mesh scale={1.012}>
            <icosahedronGeometry args={[1.05, 2]} />
            <meshBasicMaterial
              color="#7dd3fc"
              transparent
              opacity={0.22}
              wireframe
            />
          </mesh>
          <mesh scale={0.62}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial
              color="#38bdf8"
              transparent
              opacity={0.09}
              side={THREE.BackSide}
            />
          </mesh>
        </group>
      </Float>

      <group ref={orbit}>
        <mesh rotation={[0.95, 0.25, 0.25]}>
          <torusGeometry args={[1.63, 0.012, 8, 180]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.76} />
        </mesh>
        <mesh rotation={[0.95, 0.25, 0.25]} position={[1.63, 0, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
      </group>

      <group ref={accents}>
        <mesh rotation={[0.3, 0.9, 1.15]}>
          <torusGeometry args={[1.9, 0.006, 6, 180]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[0.3, 0.9, 1.15]} position={[-1.9, 0, 0]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color="#c4b5fd" />
        </mesh>
      </group>

      <Float speed={1.4} rotationIntensity={0.45} floatIntensity={0.55}>
        <mesh position={[-1.42, 0.85, 0.35]} rotation={[0.4, 0.25, 0.2]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshPhysicalMaterial
            color="#a5f3fc"
            emissive="#0891b2"
            emissiveIntensity={0.65}
            metalness={0.55}
            roughness={0.18}
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh position={[1.42, -0.82, 0.2]} rotation={[0.2, 0.6, 0.1]}>
          <icosahedronGeometry args={[0.12, 0]} />
          <meshPhysicalMaterial
            color="#c4b5fd"
            emissive="#7c3aed"
            emissiveIntensity={0.6}
            metalness={0.45}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Sparkles
        count={54}
        scale={4.6}
        size={2}
        speed={0.18}
        opacity={0.52}
        color="#93c5fd"
      />
      <pointLight position={[2.8, 2.4, 3.2]} intensity={16} color="#60a5fa" />
      <pointLight position={[-3, -2, 1]} intensity={8} color="#a78bfa" />
      <ambientLight intensity={0.65} />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.35]}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <OrbitalScene />
    </Canvas>
  );
}
