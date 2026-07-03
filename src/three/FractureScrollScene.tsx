import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows, Grid } from "@react-three/drei";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import * as THREE from "three";
import { testServices } from "@/data/testing";

/**
 * Scroll-scrubbed tensile-fracture visualization.
 * The parent wrapper is 300vh tall; the canvas sits sticky.
 * Progress 0→1 is derived from scroll position across the wrapper.
 *
 * v2: the specimen now sits inside an actual UTM rig (columns, crosshead,
 * load cell, base) under procedural studio lighting so it reads as a real
 * machine doing a real test, not a shape floating in space.
 */
export function FractureScrollScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [supports3D, setSupports3D] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      setSupports3D(!!gl && window.innerWidth >= 480);
    } catch {
      setSupports3D(false);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  const tensile = testServices.find((t) => t.slug === "tensile-testing")!;

  return (
    <section ref={wrapRef} className="relative bg-paper-warm" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-blueprint">
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-hairline bg-background/60 px-6 py-4 backdrop-blur-sm lg:px-10">
          <div className="section-index">03 / INSIDE THE TEST</div>
          <div className="eyebrow">
            <span className="inline-block size-1.5 rounded-full bg-red" />
            {tensile.eyebrow}
          </div>
        </div>

        <div className="grid h-full grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
          <div className="relative h-full">
            {supports3D && !reduced ? (
              <Canvas
                dpr={[1, 2]}
                camera={{ position: [0, 0.3, 8.5], fov: 40 }}
                frameloop="always"
                gl={{ antialias: true, alpha: true }}
                shadows
              >
                <color attach="background" args={["#00000000"]} />
                <ambientLight intensity={0.35} />
                <directionalLight
                  position={[4, 6, 5]}
                  intensity={1.1}
                  castShadow
                  shadow-mapSize={[1024, 1024]}
                />
                <directionalLight position={[-4, -1, 3]} intensity={0.5} color="#E8302B" />

                {/* Procedural studio reflections — no external HDR fetch required */}
                <Suspense fallback={null}>
                  <Environment resolution={256}>
                    <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 6, 2]} scale={[10, 4, 1]} />
                    <Lightformer form="rect" intensity={1.4} color="#E8302B" position={[-6, 1, 4]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} />
                    <Lightformer form="rect" intensity={1.8} color="#ffffff" position={[6, 1, 4]} rotation-y={-Math.PI / 2} scale={[6, 6, 1]} />
                    <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, -3, -4]} scale={[8, 8, 1]} />
                  </Environment>
                </Suspense>

                <MachineFrame />
                <MovingParts progress={scrollYProgress} />
                <CameraRig progress={scrollYProgress} />

                <ContactShadows
                  position={[0, -2.28, 0]}
                  opacity={0.55}
                  scale={9}
                  blur={2.4}
                  far={3}
                  color="#0B0B0C"
                />
                <Grid
                  position={[0, -2.29, 0]}
                  args={[14, 14]}
                  cellSize={0.5}
                  cellThickness={0.5}
                  cellColor="#3a3a3d"
                  sectionSize={2}
                  sectionThickness={1}
                  sectionColor="#E8302B"
                  fadeDistance={9}
                  fadeStrength={1.5}
                  infiniteGrid={false}
                />
              </Canvas>
            ) : (
              <StaticFallback />
            )}
          </div>

          <ReadoutPanel progress={scrollYProgress} tensile={tensile} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Static rig geometry: columns, crosshead rail, crossbeam, base      */
/*  plate with bolts. Doesn't move — the crosshead/grips that ride on  */
/*  it do, in MovingParts.                                             */
/* ------------------------------------------------------------------ */
function MachineFrame() {
  const frameMat = (
    <meshStandardMaterial color="#111113" roughness={0.35} metalness={0.85} />
  );
  const accentMat = (
    <meshStandardMaterial color="#E8302B" roughness={0.4} metalness={0.6} />
  );

  const columnX = 1.55;
  const bolt = (x: number, z: number) => (
    <mesh key={`${x}-${z}`} position={[x, -2.28, z]} castShadow>
      <cylinderGeometry args={[0.05, 0.05, 0.06, 12]} />
      {accentMat}
    </mesh>
  );

  return (
    <group>
      {/* Columns */}
      {[-columnX, columnX].map((x) => (
        <mesh key={x} position={[x, 0, 0]} castShadow>
          <boxGeometry args={[0.22, 4.6, 0.22]} />
          {frameMat}
        </mesh>
      ))}

      {/* Crossbeam (fixed top) */}
      <mesh position={[0, 2.35, 0]} castShadow>
        <boxGeometry args={[3.5, 0.3, 0.4]} />
        {frameMat}
      </mesh>
      <mesh position={[0, 2.22, 0]}>
        <boxGeometry args={[3.5, 0.04, 0.42]} />
        {accentMat}
      </mesh>

      {/* Base plate */}
      <mesh position={[0, -2.35, 0]} receiveShadow>
        <boxGeometry args={[3.6, 0.3, 1.6]} />
        {frameMat}
      </mesh>
      {[-1.5, 1.5].map((x) => [-0.6, 0.6].map((z) => bolt(x, z)))}

      {/* Feet */}
      {[-1.5, 1.5].map((x) => (
        <mesh key={`foot-${x}`} position={[x, -2.55, 0]}>
          <boxGeometry args={[0.5, 0.12, 1.2]} />
          {frameMat}
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Specimen, grips, load cell and crack debris — everything driven    */
/*  directly off scroll progress so it scrubs cleanly in both          */
/*  directions.                                                        */
/* ------------------------------------------------------------------ */
function MovingParts({ progress }: { progress: MotionValue<number> }) {
  const topGrip = useRef<THREE.Group>(null);
  const botGrip = useRef<THREE.Group>(null);
  const topHalf = useRef<THREE.Mesh>(null);
  const botHalf = useRef<THREE.Mesh>(null);
  const specimenRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const flashRef = useRef<THREE.PointLight>(null);
  const debrisRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const N = 40;
    for (let i = 0; i <= N; i++) {
      const y = -1 + (i / N) * 2;
      const t = y;
      const w = 0.22 + 0.23 * Math.pow(Math.abs(t), 2.2);
      pts.push(new THREE.Vector2(w, y));
    }
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  // Half geometry with a jittered, torn fracture face instead of a clean cut
  const halfGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const N = 24;
    for (let i = 0; i <= N; i++) {
      const y = i / N;
      const w = 0.22 + 0.23 * Math.pow(Math.abs(y), 2.2);
      pts.push(new THREE.Vector2(w, y));
    }
    const g = new THREE.LatheGeometry(pts, 40);
    const pos = g.attributes.position;
    const rand = (i: number) => {
      const x = Math.sin(i * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < 0.07) {
        const fall = 1 - y / 0.07;
        pos.setY(i, y + (rand(i) - 0.5) * 0.1 * fall);
        const rj = 1 + (rand(i + 500) - 0.5) * 0.4 * fall;
        pos.setX(i, pos.getX(i) * rj);
        pos.setZ(i, pos.getZ(i) * rj);
      }
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
    return g;
  }, []);

  // Small torn-off shards that fly out at the moment of fracture
  const debrisCount = 10;
  const debrisSeed = useMemo(
    () =>
      Array.from({ length: debrisCount }, (_, i) => {
        const a = (i / debrisCount) * Math.PI * 2;
        return {
          dir: new THREE.Vector3(Math.cos(a), (Math.random() - 0.3) * 0.6, Math.sin(a)).normalize(),
          spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(6),
          scale: 0.035 + Math.random() * 0.05,
        };
      }),
    [],
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const p = progress.get();

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.15) * 0.12;
    }

    const stretch = THREE.MathUtils.clamp((p - 0.05) / 0.7, 0, 1);
    const gripOffset = stretch * 0.7;
    const neck = stretch * 0.55;

    if (topGrip.current) topGrip.current.position.y = 1.15 + gripOffset;
    if (botGrip.current) botGrip.current.position.y = -1.15 - gripOffset;

    const fractureP = THREE.MathUtils.clamp((p - 0.75) / 0.15, 0, 1);
    const fractured = p > 0.75;

    if (specimenRef.current && wireRef.current) {
      specimenRef.current.visible = !fractured;
      wireRef.current.visible = !fractured;
      const sy = 1 + stretch * 0.35;
      const sxz = 1 - neck * 0.55;
      specimenRef.current.scale.set(sxz, sy, sxz);
      wireRef.current.scale.set(sxz, sy, sxz);
    }

    if (topHalf.current && botHalf.current) {
      topHalf.current.visible = fractured;
      botHalf.current.visible = fractured;
      const sep = fractureP;
      topHalf.current.position.y = 0.04 + sep * 0.55 + gripOffset * 0.5;
      botHalf.current.position.y = -0.04 - sep * 0.55 - gripOffset * 0.5;
      topHalf.current.rotation.z = sep * 0.06;
      botHalf.current.rotation.z = -sep * 0.05;
    }

    // Fracture flash — a quick red pulse right at the break, purely a
    // function of progress so it's reversible on scroll-up too.
    if (flashRef.current) {
      const d = (p - 0.76) / 0.025;
      flashRef.current.intensity = Math.exp(-d * d) * 9;
    }

    // Debris shards
    if (debrisRef.current) {
      debrisSeed.forEach((d, i) => {
        const t = fractureP;
        dummy.position.copy(d.dir).multiplyScalar(t * 0.9);
        dummy.position.y += gripOffset * 0.5 - t * t * 0.5; // gravity settle
        dummy.rotation.set(d.spin.x * t, d.spin.y * t, d.spin.z * t);
        const s = d.scale * (fractured ? 1 : 0);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        debrisRef.current!.setMatrixAt(i, dummy.matrix);
      });
      debrisRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Crosshead assembly (top, moving) */}
      <group ref={topGrip} position={[0, 1.15, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.1, 0.34, 1.1]} />
          <meshStandardMaterial color="#1b1b1e" roughness={0.3} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.05, 0]} castShadow>
          <boxGeometry args={[0.6, 0.24, 0.6]} />
          <meshStandardMaterial color="#0B0B0C" roughness={0.4} metalness={0.8} />
        </mesh>
        {/* Load cell */}
        <mesh position={[0, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.28, 24]} />
          <meshStandardMaterial color="#E8302B" roughness={0.35} metalness={0.6} />
        </mesh>
      </group>

      {/* Actuator/grip assembly (bottom, moving) */}
      <group ref={botGrip} position={[0, -1.15, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.1, 0.34, 1.1]} />
          <meshStandardMaterial color="#1b1b1e" roughness={0.3} metalness={0.9} />
        </mesh>
        <mesh position={[0, -0.05, 0]} castShadow>
          <boxGeometry args={[0.6, 0.24, 0.6]} />
          <meshStandardMaterial color="#0B0B0C" roughness={0.4} metalness={0.8} />
        </mesh>
        {/* Hydraulic actuator rod running down to the base */}
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 1.6, 20]} />
          <meshStandardMaterial color="#3a3a3d" roughness={0.2} metalness={1} />
        </mesh>
      </group>

      {/* Whole specimen (pre-fracture) */}
      <mesh ref={specimenRef} geometry={geo} castShadow>
        <meshStandardMaterial color="#C9CBCC" roughness={0.28} metalness={0.85} />
      </mesh>
      <mesh ref={wireRef} geometry={geo}>
        <meshBasicMaterial color="#E8302B" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Fractured halves */}
      <mesh ref={topHalf} geometry={halfGeo} visible={false} castShadow>
        <meshStandardMaterial color="#C9CBCC" roughness={0.32} metalness={0.8} />
      </mesh>
      <mesh ref={botHalf} geometry={halfGeo} visible={false} rotation={[Math.PI, 0, 0]} castShadow>
        <meshStandardMaterial color="#C9CBCC" roughness={0.32} metalness={0.8} />
      </mesh>

      {/* Debris shards */}
      <instancedMesh ref={debrisRef} args={[undefined, undefined, debrisCount]} castShadow>
        <tetrahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#9a9ca0" roughness={0.4} metalness={0.7} />
      </instancedMesh>

      {/* Fracture flash */}
      <pointLight ref={flashRef} position={[0, 0, 0.5]} color="#ff3b30" intensity={0} distance={4} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Camera dolly — pulls back to show the whole rig at rest, pushes in */
/*  during necking, pulls back again once fractured.                   */
/* ------------------------------------------------------------------ */
function CameraRig({ progress }: { progress: MotionValue<number> }) {
  const { camera } = useThree();

  useFrame(() => {
    const p = progress.get();
    const intro = 1 - THREE.MathUtils.smoothstep(p, 0, 0.12);
    const outro = THREE.MathUtils.smoothstep(p, 0.88, 1);

    const targetZ = 8.5 - intro * -1.3 - 2.4 * THREE.MathUtils.smoothstep(p, 0.15, 0.55) + outro * 1.6;
    const targetY = 0.3 + intro * 0.4 - outro * 0.2;

    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4, 0.05);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 4, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function ReadoutPanel({
  progress,
  tensile,
}: {
  progress: MotionValue<number>;
  tensile: (typeof testServices)[number];
}) {
  const stress = useTransform(progress, [0, 0.25, 0.6, 0.72, 0.75, 1], [0, 120, 540, 620, 300, 300]);
  const strain = useTransform(progress, [0, 0.25, 0.6, 0.72, 0.75, 1], [0, 0.05, 0.28, 0.72, 0.98, 0.98]);
  const travel = useTransform(progress, [0, 0.05, 0.75, 1], [0, 0, 14, 14]);
  const [s, setS] = useState({ stress: 0, strain: 0, travel: 0 });

  useEffect(() => {
    const u1 = stress.on("change", (v) => setS((p) => ({ ...p, stress: v })));
    const u2 = strain.on("change", (v) => setS((p) => ({ ...p, strain: v })));
    const u3 = travel.on("change", (v) => setS((p) => ({ ...p, travel: v })));
    return () => {
      u1();
      u2();
      u3();
    };
  }, [stress, strain, travel]);

  const yielded = s.stress >= 540;
  const fractured = s.strain >= 0.9;

  return (
    <div className="relative flex h-full flex-col justify-center gap-8 border-l border-hairline bg-background/60 p-8 lg:p-12">
      <div>
        <div className="section-index">READOUT</div>
        <h3 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">
          {fractured ? "Specimen Failed" : yielded ? "Yielding" : "Applying Load"}
        </h3>
        <p className="mt-3 max-w-md text-sm text-neutral-500">
          {fractured
            ? `Fracture recorded. ${tensile.standards[0].code} — ${tensile.standards[0].title}.`
            : "Servo-hydraulic UTM under closed-loop displacement control. Live extensometry."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 border-y border-hairline py-8">
        <div>
          <div className="eyebrow-muted">STRESS σ</div>
          <div className={`mt-2 font-mono text-5xl font-bold tabular-nums transition-colors ${fractured ? "text-red" : "text-ink"}`}>
            {Math.round(s.stress)}
            <span className="ml-1 text-lg text-neutral-500">MPa</span>
          </div>
        </div>
        <div>
          <div className="eyebrow-muted">STRAIN ε</div>
          <div className="mt-2 font-mono text-5xl font-bold tabular-nums text-ink">
            {(s.strain * 100).toFixed(1)}
            <span className="ml-1 text-lg text-neutral-500">%</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-neutral-500">
        <span>Crosshead travel</span>
        <span className="text-ink">{s.travel.toFixed(1)} mm</span>
      </div>

      <motion.div
        animate={{ opacity: yielded ? 1 : 0.4 }}
        className="inline-flex items-center gap-3 self-start border border-red bg-red/5 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-red"
      >
        <span className="size-1.5 rounded-full bg-red" />
        Yield point · σ_y ≈ 540 MPa
      </motion.div>

      <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
        {tensile.standards.slice(0, 2).map((s) => (
          <div key={s.code}>{s.code}</div>
        ))}
      </div>
    </div>
  );
}

function StaticFallback() {
  return (
    <div className="flex h-full items-center justify-center p-8">
      <svg viewBox="0 0 800 500" className="w-full max-w-xl">
        {/* Columns */}
        <rect x="180" y="40" width="20" height="420" fill="#0B0B0C" />
        <rect x="600" y="40" width="20" height="420" fill="#0B0B0C" />
        {/* Crossbeam */}
        <rect x="160" y="30" width="480" height="24" fill="#0B0B0C" />
        {/* Base */}
        <rect x="140" y="440" width="520" height="26" fill="#0B0B0C" />
        {/* Grips */}
        <rect x="360" y="90" width="80" height="30" fill="#1b1b1e" />
        <rect x="360" y="370" width="80" height="30" fill="#1b1b1e" />
        {/* Specimen */}
        <path
          d="M 380 120 Q 360 230 380 340 L 420 340 Q 440 230 420 120 Z"
          fill="none"
          stroke="#0B0B0C"
          strokeWidth="2"
        />
        <line x1="280" y1="230" x2="520" y2="230" stroke="#E8302B" strokeDasharray="4 4" strokeWidth="1" />
      </svg>
    </div>
  );
}