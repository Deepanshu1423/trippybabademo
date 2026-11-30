'use client';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, OrbitControls, useTexture } from '@react-three/drei';
import { CatmullRomCurve3, DoubleSide, Group, Mesh, SRGBColorSpace, Vector3 } from 'three';
import Link from 'next/link';

const locations = [
  { name: 'Kashmir', slug: 'kashmir', lat: 34, lon: 75 },
  { name: 'Bali', slug: 'bali', lat: -8, lon: 115 },
  { name: 'Bhutan', slug: 'bhutan', lat: 27, lon: 90 },
  { name: 'Thailand', slug: 'thailand', lat: 14, lon: 101 },
  { name: 'Maldives', slug: 'maldives', lat: 4, lon: 73 },
  { name: 'Dubai', slug: 'dubai', lat: 25, lon: 55 },
];
function point(lat: number, lon: number, radius = 1.8) {
  const phi = (90 - lat) * Math.PI / 180, theta = (lon + 180) * Math.PI / 180;
  return new Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
}
function Flight({ end, paused, offset }: { end: typeof locations[number]; paused: boolean; offset: number }) {
  const plane = useRef<Group>(null);
  const progress = useRef(offset);
  const curve = useMemo(() => {
    const start = point(28, 77, 1.83), finish = point(end.lat, end.lon, 1.83);
    const mid = start.clone().add(finish).normalize().multiplyScalar(2.22);
    return new CatmullRomCurve3([start, mid, finish]);
  }, [end]);
  const points = useMemo(() => curve.getPoints(72), [curve]);
  useFrame((_, delta) => {
    if (paused || !plane.current) return;
    progress.current = (progress.current + Math.min(delta, .05) * .075) % 1;
    const position = curve.getPointAt(progress.current);
    const tangent = curve.getTangentAt(progress.current);
    plane.current.position.copy(position);
    plane.current.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), tangent.normalize());
  });
  return <><Line points={points} color="#C6A36B" transparent opacity={.8} lineWidth={1.25}/><group ref={plane} position={points[0]} scale={.065}>
    <mesh><coneGeometry args={[.24, 1.6, 6]}/><meshBasicMaterial color="#F8F7F2"/></mesh>
    <mesh rotation={[0,0,Math.PI / 2]} position={[0,-.08,0]}><boxGeometry args={[.2,1.55,.08]}/><meshBasicMaterial color="#C6A36B"/></mesh>
    <mesh position={[0,-.6,0]}><boxGeometry args={[.75,.14,.08]}/><meshBasicMaterial color="#C6A36B"/></mesh>
  </group></>;
}
function Earth({ paused, onReady }: {paused: boolean; onReady: () => void}) {
  const texture = useTexture('/images/globe/earth-emerald.webp');
  texture.colorSpace = SRGBColorSpace;
  useEffect(() => { const frame = requestAnimationFrame(onReady); return () => cancelAnimationFrame(frame); }, [onReady]);
  const [selected, setSelected] = useState<string | null>(null);
  const marker = useRef<Mesh>(null);
  useFrame(({ clock }) => { if (marker.current && !paused) marker.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2) * .12); });
  return <group rotation={[0,Math.PI,-.12]}>
    <mesh><sphereGeometry args={[1.8,64,48]}/><meshStandardMaterial map={texture} roughness={.82} metalness={.08}/></mesh>
    {locations.map((location, i) => <group key={location.slug} position={point(location.lat, location.lon, 1.835)}>
      <mesh ref={i === 0 ? marker : undefined} onClick={e => { e.stopPropagation(); setSelected(selected === location.slug ? null : location.slug); }} onPointerOver={e => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}><sphereGeometry args={[.035,12,12]}/><meshBasicMaterial color="#C6A36B"/></mesh>
      <mesh quaternion={undefined} rotation={[Math.PI / 2,0,0]}><ringGeometry args={[.055,.065,24]}/><meshBasicMaterial color="#C6A36B" transparent opacity={.4} side={DoubleSide}/></mesh>
      {selected === location.slug && <Html center distanceFactor={7} zIndexRange={[10,0]}><Link className="globe-marker-label" href={`/destinations/${location.slug}`}>Discover {location.name}</Link></Html>}
    </group>)}
    {[locations[1],locations[4],locations[5]].map((end,i) => <Flight key={end.slug} end={end} paused={paused} offset={i * .32}/>)}
  </group>;
}
export default function TravelGlobe({ paused, onReady, onUnavailable }: {paused: boolean; onReady: () => void; onUnavailable: () => void}) {
  return <Canvas camera={{ position: [0,0,5.8], fov: 43 }} dpr={[1,1.5]} frameloop={paused ? 'demand' : 'always'} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} fallback={null} onCreated={({ gl }) => { gl.domElement.setAttribute('aria-label','Interactive world globe. Drag to rotate, or explore destinations using the cards.'); gl.domElement.setAttribute('role','img'); gl.domElement.addEventListener('webglcontextlost', onUnavailable); }}>
    <ambientLight intensity={1.6}/><directionalLight position={[3,4,5]} intensity={2.4}/><directionalLight position={[-3,-2,2]} color="#C6A36B" intensity={.6}/>
    <Suspense fallback={null}><Earth paused={paused} onReady={onReady}/></Suspense><OrbitControls enableZoom={false} enablePan={false} autoRotate={!paused} autoRotateSpeed={.38} rotateSpeed={.5} minPolarAngle={Math.PI * .28} maxPolarAngle={Math.PI * .7}/>
  </Canvas>;
}
