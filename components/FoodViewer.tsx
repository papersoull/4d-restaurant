"use client";

import { Suspense, useRef } from "react";
import { Canvas, ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, OrbitControls, ContactShadows } from "@react-three/drei";
import { Color, Group, MathUtils } from "three";
import { menuItems } from "@/data/menu";
import { useMenuStore } from "@/store/menu-store";

const highlightColor = new Color("#f59e0b");

function CameraRig() {
  const { camera } = useThree();
  const mode = useMenuStore((s) => s.cameraMode);

  useFrame(() => {
    // Smoothly blend between cinematic default view and plate-level table view.
    const target = mode === "default" ? [0, 2.2, 5] : [0, 1.0, 2.3];
    camera.position.x = MathUtils.lerp(camera.position.x, target[0], 0.08);
    camera.position.y = MathUtils.lerp(camera.position.y, target[1], 0.08);
    camera.position.z = MathUtils.lerp(camera.position.z, target[2], 0.08);
    camera.lookAt(0, 0.8, 0);
  });

  return null;
}

function BurgerModel() {
  const group = useRef<Group>(null);
  const selectedIngredientId = useMenuStore((s) => s.selectedIngredientId);
  const setSelectedIngredientId = useMenuStore((s) => s.setSelectedIngredientId);
  const extraCheese = useMenuStore((s) => s.extraCheese);
  const removeOnions = useMenuStore((s) => s.removeOnions);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.18;
  });

  const ingredientData = menuItems.find((i) => i.id === "signature-burger")?.ingredients ?? [];

  const clickable = (id: string) => ({
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      setSelectedIngredientId(id);
    },
    castShadow: true,
    receiveShadow: true
  });

  const mat = (id: string, color: string) => ({
    color: selectedIngredientId === id ? highlightColor : new Color(color),
    metalness: 0.15,
    roughness: 0.45
  });

  const selected = ingredientData.find((ing) => ing.id === selectedIngredientId);

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      <mesh position={[0, 0.9, 0]} {...clickable("bun")}>
        <cylinderGeometry args={[1.4, 1.25, 0.65, 48]} />
        <meshStandardMaterial {...mat("bun", "#e8b46a")} />
      </mesh>
      <mesh position={[0, 0.32, 0]} {...clickable("patty")}>
        <cylinderGeometry args={[1.2, 1.2, 0.42, 48]} />
        <meshStandardMaterial {...mat("patty", "#6d3d24")} />
      </mesh>
      <mesh position={[0, 0.57, 0]} visible={!removeOnions} {...clickable("onion")}>
        <torusGeometry args={[0.7, 0.06, 16, 100]} />
        <meshStandardMaterial {...mat("onion", "#d6a6d6")} />
      </mesh>
      <mesh position={[0, 0.48, 0]} {...clickable("cheese")}>
        <boxGeometry args={[2.1, extraCheese ? 0.17 : 0.09, 2.1]} />
        <meshStandardMaterial {...mat("cheese", "#f8c449")} />
      </mesh>
      <mesh position={[0, 0.7, 0]} {...clickable("lettuce")}>
        <torusGeometry args={[1.02, 0.14, 20, 90]} />
        <meshStandardMaterial {...mat("lettuce", "#57ad5d")} />
      </mesh>

      {selected ? (
        <Html position={[0, 1.9, 0]} center distanceFactor={9}>
          <div className="w-56 rounded-xl border border-white/15 bg-black/85 p-3 text-xs shadow-xl backdrop-blur">
            <p className="text-amber-400">{selected.name}</p>
            <p className="mt-1 text-zinc-300">{selected.calories} kcal</p>
            <p className="mt-1 text-zinc-400">{selected.description}</p>
          </div>
        </Html>
      ) : null}
    </group>
  );
}

function PizzaModel() {
  const selectedIngredientId = useMenuStore((s) => s.selectedIngredientId);
  const setSelectedIngredientId = useMenuStore((s) => s.setSelectedIngredientId);

  // For production, swap these primitives with optimized GLB assets via useGLTF.

  const segment = (id: string, color: string, pos: [number, number, number]) => (
    <mesh
      key={id}
      position={pos}
      castShadow
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        setSelectedIngredientId(id);
      }}
    >
      <sphereGeometry args={[0.25, 24, 24]} />
      <meshStandardMaterial color={selectedIngredientId === id ? "#f59e0b" : color} />
    </mesh>
  );

  return (
    <group position={[0, 0.1, 0]}>
      <mesh castShadow receiveShadow onClick={() => setSelectedIngredientId("crust")}>
        <cylinderGeometry args={[1.6, 1.6, 0.24, 64]} />
        <meshStandardMaterial color={selectedIngredientId === "crust" ? "#f59e0b" : "#df9952"} />
      </mesh>
      <mesh position={[0, 0.13, 0]} castShadow receiveShadow onClick={() => setSelectedIngredientId("mozzarella")}>
        <cylinderGeometry args={[1.45, 1.45, 0.1, 64]} />
        <meshStandardMaterial color={selectedIngredientId === "mozzarella" ? "#f59e0b" : "#f4d9a1"} />
      </mesh>
      {segment("mushroom", "#8b6f5e", [0.4, 0.25, 0.4])}
      {segment("truffle", "#d6b48a", [-0.5, 0.25, -0.35])}
    </group>
  );
}

export function FoodViewer() {
  const selectedItemId = useMenuStore((s) => s.selectedItemId);
  const setSelectedIngredientId = useMenuStore((s) => s.setSelectedIngredientId);

  return (
    <div className="relative h-[62vh] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900 to-black shadow-glow sm:h-[78vh]">
      <Canvas shadows camera={{ position: [0, 2.2, 5], fov: 48 }} dpr={[1, 2]} onPointerMissed={() => setSelectedIngredientId(null)}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <spotLight position={[3, 5, 3]} angle={0.38} penumbra={0.75} intensity={2.2} castShadow />
          <pointLight position={[-2, 2, -2]} intensity={0.8} color="#ffe8c6" />
          <Environment preset="city" />
          <CameraRig />
          {selectedItemId === "signature-burger" ? <BurgerModel /> : <PizzaModel />}
          <ContactShadows position={[0, -0.55, 0]} blur={2.6} opacity={0.45} scale={6} />
          <OrbitControls enablePan autoRotate autoRotateSpeed={0.65} enableDamping dampingFactor={0.08} minDistance={1.8} maxDistance={8} />
        </Suspense>
      </Canvas>
    </div>
  );
}
