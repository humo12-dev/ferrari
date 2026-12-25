"use client";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  Component,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import * as T from "three";

const draco = new DRACOLoader().setDecoderPath("/draco/");
const paints = ["#dc0906", "#ffbb00", "#d6d7df", "#202127"];
function Model({
  color,
  reset,
  ready,
}: {
  color: string;
  reset: number;
  ready: () => void;
}) {
  const { scene: car } = useLoader(GLTFLoader, "/ferrari.glb", (loader) =>
    loader.setDRACOLoader(draco),
  );
  const { camera, scene, gl, size, invalidate } = useThree();
  const orbit = useRef<OrbitControls | null>(null);
  useLayoutEffect(() => {
    const pm = new T.PMREMGenerator(gl),
      room = new RoomEnvironment();
    const map = pm.fromScene(room, 0.04);
    scene.environment = map.texture;
    scene.environmentIntensity = 0.56;
    const surfaces: Record<string, [number, number, number]> = {
      metal_gray: [0x64666c, 0.92, 0.27],
      metal_chrome: [0xbcc1cc, 1, 0.18],
      Tires: [0x1b1b1c, 0.02, 0.8],
      Carbon_Fiber: [0x202124, 0.35, 0.38],
      Carpet: [0x121212, 0, 0.9],
      Interior_light: [0x353438, 0.05, 0.7],
      Leather: [0x18181a, 0, 0.56],
      Interior_dark: [0x101011, 0, 0.75],
      plastic_gray: [0x252628, 0.16, 0.54],
      Projector_Glass: [0x47484e, 0.7, 0.14],
    };
    car.traverse((node) => {
      if (!(node instanceof T.Mesh)) return;
      const m = node.material,
        s = surfaces[m.name];
      if (s) {
        m.color.setHex(s[0]);
        m.metalness = s[1];
        m.roughness = s[2];
      }
    });
    room.dispose();
    pm.dispose();
    const paint = new T.MeshPhysicalMaterial({
      metalness: 0.48,
      roughness: 0.23,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const body = car.getObjectByName("body") as T.Mesh;
    const old = body.material;
    body.material = paint;
    const glass = car.getObjectByName("glass") as T.Mesh;
    const tint = new T.MeshPhysicalMaterial({
      color: 0x151a22,
      metalness: 0.55,
      roughness: 0.09,
      transparent: true,
      opacity: 0.83,
    });
    const original = glass.material;
    glass.material = tint;
    ready();
    return () => {
      body.material = old;
      glass.material = original;
      tint.dispose();
      paint.dispose();
      scene.environment = null;
      map.dispose();
    };
  }, [car, gl, scene, ready]);
  useLayoutEffect(() => {
    const body = car.getObjectByName("body") as T.Mesh<
      T.BufferGeometry,
      T.MeshPhysicalMaterial
    >;
    body.material.color.set(color);
    invalidate();
  }, [car, color, invalidate]);
  useEffect(() => {
    const control = new OrbitControls(camera, gl.domElement);
    orbit.current = control;
    const distance = Math.max(6.1, (6.6 * size.height) / size.width);
    camera.position.set(
      -0.78 * distance,
      0.64 + 0.15 * distance,
      -0.62 * distance,
    );
    control.target.set(0, 0.62, 0);
    control.enableDamping = true;
    control.dampingFactor = 0.08;
    control.enablePan = false;
    control.minDistance = distance * 0.6;
    control.maxDistance = distance * 1.55;
    control.maxPolarAngle = Math.PI * 0.492;
    control.addEventListener("change", () => invalidate());
    control.update();
    invalidate();
    return () => {
      control.dispose();
      orbit.current = null;
    };
  }, [camera, gl, size, reset, invalidate]);
  useFrame(() => {
    orbit.current?.update();
  });
  return (
    <>
      <primitive object={car} dispose={null} />
      <directionalLight position={[-4, 6, -3]} intensity={1.05} />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.025, 0]}
        scale={[1.6, 2.95, 1]}
      >
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          transparent
          vertexShader="varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }"
          fragmentShader="varying vec2 v; void main(){ gl_FragColor=vec4(0.,0.,0.,1.-smoothstep(.20,.51,length(v-.5))); }"
        />
      </mesh>
    </>
  );
}
class Boundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <div className="failure">
        Не удалось открыть 3D. Проверьте поддержку WebGL 2 и перезагрузите
        страницу.
      </div>
    ) : (
      this.props.children
    );
  }
}
export default function Studio() {
  const [color, choose] = useState(paints[0]),
    [reset, set] = useState(0),
    [ready, loaded] = useState(false);
  const done = useRef(() => loaded(true));
  return (
    <Boundary>
      {!ready && <div className="loading">Загружаем 458 Spider…</div>}
      <Canvas
        camera={{ fov: 40 }}
        dpr={[1, 1.65]}
        frameloop="demand"
        fallback={<div className="failure">Для 3D требуется WebGL 2</div>}
      >
        <Suspense fallback={null}>
          <Model color={color} reset={reset} ready={done.current} />
        </Suspense>
      </Canvas>
      <div className="paints">
        {paints.map((p, i) => (
          <button
            key={p}
            aria-label={["Красный", "Жёлтый", "Серебристый", "Графитовый"][i]}
            aria-pressed={p === color}
            style={{ background: p }}
            onClick={() => choose(p)}
          />
        ))}
        <button onClick={() => set((n) => n + 1)}>Сбросить вид</button>
      </div>
    </Boundary>
  );
}
