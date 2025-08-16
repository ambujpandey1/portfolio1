import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

const Earth = () => {
  const earth = useGLTF("/planet/scene.gltf"); // Ensure the file is optimized
  return (
    <primitive object={earth.scene} scale={3} position-y={0} rotation-y={0} />
  );
};

// Replace <div> with a 3D object for the fallback
const Loader = () => {
  return (
    <mesh>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color="gray" />
    </mesh>
  );
};

const EarthCanvas = () => {
  return (
    <Canvas
      dpr={[1]} // Reduce device pixel ratio
      shadows={false} // Disable shadows
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<Loader />}>
        <OrbitControls
          autoRotate={false} // Disable auto-rotation
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default React.memo(EarthCanvas);
