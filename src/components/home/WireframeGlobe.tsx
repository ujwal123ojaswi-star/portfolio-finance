import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group } from "three";

export function WireframeGlobe() {
  const groupRef = useRef<Group>(null);
  const { viewport } = useThree();
  // Wide screens: park the globe to the right so it never sits behind the hero text.
  // Narrow screens: hide it (stars only) so it never crowds the name.
  const wide = viewport.width > 6.5;
  const position: [number, number, number] = wide
    ? [viewport.width * 0.3, 0, 0]
    : [0, 0, -3];
  const scale = wide ? 1.15 : 0.9;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.09;
    groupRef.current.rotation.x += delta * 0.015;
  });

  return (
    <group position={position} scale={scale} visible={wide}>
      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[1.3, 2]} />
          <meshBasicMaterial
            color="#14e6c8"
            wireframe
            transparent
            opacity={0.32}
          />
        </mesh>
        <mesh rotation={[0.4, 0.2, 0]}>
          <icosahedronGeometry args={[0.95, 1]} />
          <meshBasicMaterial
            color="#8b5cf6"
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshBasicMaterial color="#14e6c8" transparent opacity={0.18} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.42, 16, 16]} />
          <meshBasicMaterial
            color="#14e6c8"
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>
    </group>
  );
}
