"use client";

import {
  Bounds,
  Center,
  Environment,
  OrbitControls,
  useBounds,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Box3, Vector3 } from "three";
import type { Group } from "three";

export interface ModelSceneHandle {
  reset: () => void;
  zoom: (factor: number) => void;
}

interface ModelSceneProps {
  modelUrl: string;
  autoRotate: boolean;
  onReady: (handle: ModelSceneHandle) => void;
  onLoaded: () => void;
}

/** Frames the model once it is mounted and exposes imperative camera actions to the toolbar. */
function CameraRig({
  controlsRef,
  onReady,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  onReady: (handle: ModelSceneHandle) => void;
}) {
  const bounds = useBounds();
  const camera = useThree((state) => state.camera);

  // A passive effect: the loaded scene is only attached to the Bounds group after the layout phase.
  useEffect(() => {
    bounds.refresh().clip().fit();
    onReady({
      reset: () => bounds.refresh().clip().fit(),
      zoom: (factor) => {
        const controls = controlsRef.current;
        if (!controls) return;
        const offset = camera.position.clone().sub(controls.target);
        camera.position
          .copy(controls.target)
          .add(offset.multiplyScalar(factor));
        controls.update();
      },
    });
    // The rig only needs to frame once per mounted model.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

function Model({ url, onLoaded }: { url: string; onLoaded: () => void }) {
  const { scene } = useGLTF(url);
  const group = useRef<Group>(null);

  useLayoutEffect(() => {
    // Normalise very large or very small models so the camera and clipping planes behave predictably.
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const longest = Math.max(size.x, size.y, size.z);
    if (group.current && longest > 0)
      group.current.scale.setScalar(10 / longest);
    onLoaded();
  }, [scene, onLoaded]);

  useEffect(() => {
    return () => {
      scene.traverse((object) => {
        const mesh = object as import("three").Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        materials.forEach((material) => material.dispose());
      });
      useGLTF.clear(url);
    };
  }, [scene, url]);

  return (
    <group ref={group}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export function ModelScene({
  modelUrl,
  autoRotate,
  onReady,
  onLoaded,
}: ModelSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { progress } = useProgress();

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[8, 12, 6]} intensity={1.6} />
      <directionalLight position={[-8, 4, -6]} intensity={0.5} />
      <Environment preset="city" />
      <Bounds margin={1.5} observe={false}>
        <Model url={modelUrl} onLoaded={onLoaded} />
        <CameraRig controlsRef={controlsRef} onReady={onReady} />
      </Bounds>
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        enablePan
        autoRotate={autoRotate && progress >= 100}
        autoRotateSpeed={0.6}
        minDistance={1}
        maxDistance={200}
        maxPolarAngle={Math.PI * 0.495}
      />
    </>
  );
}
