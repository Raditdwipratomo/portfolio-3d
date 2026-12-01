import { Suspense } from "react";
import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { Astronaut } from "./Astronaut";
import Loader from "./Loader";

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.pointer.x / 10, 1 + state.pointer.y / 10, 3],
      0.5,
      delta,
    );
  });
}

export default function HeroCanvas({ isMobile }) {
  return (
    <Canvas camera={{ position: [0, 1, 3] }}>
      <Suspense fallback={<Loader />}>
        <Float>
          <Astronaut
            scale={isMobile ? 0.23 : 0.3}
            position={isMobile ? [0, -1.5, 0] : [1.3, -1, 0]}
          />
        </Float>
      </Suspense>
      <Rig />
    </Canvas>
  );
}
