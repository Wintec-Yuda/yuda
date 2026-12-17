"use client";

import { useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { edges, nodes, type SceneNode } from "@/data/scene";

const ACCENT = new THREE.Color("#6dffb4");
const ACCENT_2 = new THREE.Color("#4cc9ff");
const DIM = new THREE.Color("#9aa4ae");

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function colorFor(kind: SceneNode["kind"]) {
	if (kind === "client") return ACCENT_2;
	if (kind === "infra") return DIM;
	return ACCENT;
}

function Node({
	node,
	active,
	dimmed,
	onHover,
}: {
	node: SceneNode;
	active: boolean;
	dimmed: boolean;
	onHover: (id: string | null) => void;
}) {
	const ref = useRef<THREE.Group>(null);
	const color = colorFor(node.kind);

	useFrame((_, dt) => {
		if (!ref.current) return;
		const target = active ? 1.7 : 1;
		const s = THREE.MathUtils.damp(ref.current.scale.x, target, 10, dt);
		ref.current.scale.setScalar(s);
	});

	return (
		<group position={node.pos}>
			<group ref={ref}>
				<mesh
					onPointerOver={(e) => {
						e.stopPropagation();
						onHover(node.id);
					}}
					onPointerOut={() => onHover(null)}
				>
					<sphereGeometry args={[0.28, 12, 12]} />
					<meshBasicMaterial transparent opacity={0} depthWrite={false} />
				</mesh>
				<mesh>
					<sphereGeometry args={[0.085, 24, 24]} />
					<meshBasicMaterial color={color} transparent opacity={dimmed ? 0.35 : 1} />
				</mesh>
				<mesh>
					<sphereGeometry args={[0.2, 24, 24]} />
					<meshBasicMaterial
						color={color}
						transparent
						opacity={dimmed ? 0.04 : active ? 0.28 : 0.12}
						blending={THREE.AdditiveBlending}
						depthWrite={false}
					/>
				</mesh>
			</group>
		</group>
	);
}

function Edge({ a, b, lit, dimmed, offset }: { a: SceneNode; b: SceneNode; lit: boolean; dimmed: boolean; offset: number }) {
	const packet = useRef<THREE.Mesh>(null);
	const start = useMemo(() => new THREE.Vector3(...a.pos), [a]);
	const end = useMemo(() => new THREE.Vector3(...b.pos), [b]);

	useFrame(({ clock }) => {
		if (!packet.current) return;
		const speed = lit ? 0.9 : 0.35;
		const t = (clock.elapsedTime * speed + offset) % 1;
		packet.current.position.lerpVectors(start, end, t);
		const fade = Math.sin(t * Math.PI);
		(packet.current.material as THREE.MeshBasicMaterial).opacity = (dimmed ? 0.15 : 0.95) * fade;
	});

	return (
		<>
			<Line
				points={[a.pos, b.pos]}
				color={lit ? "#6dffb4" : "#ffffff"}
				lineWidth={lit ? 1.4 : 1}
				transparent
				opacity={lit ? 0.7 : dimmed ? 0.05 : 0.14}
			/>
			<mesh ref={packet}>
				<sphereGeometry args={[0.035, 10, 10]} />
				<meshBasicMaterial color={lit ? "#ffffff" : "#6dffb4"} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
			</mesh>
		</>
	);
}

function Dust({ count }: { count: number }) {
	const ref = useRef<THREE.Points>(null);
	const positions = useMemo(() => {
		const arr = new Float32Array(count * 3);
		for (let i = 0; i < count; i++) {
			const r = 4 + Math.random() * 6;
			const theta = Math.random() * Math.PI * 2;
			const phi = Math.acos(2 * Math.random() - 1);
			arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
			arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
			arr[i * 3 + 2] = r * Math.cos(phi) - 3;
		}
		return arr;
	}, [count]);

	useFrame((_, dt) => {
		if (ref.current) ref.current.rotation.y += dt * 0.015;
	});

	return (
		<points ref={ref}>
			<bufferGeometry>
				<bufferAttribute attach="attributes-position" args={[positions, 3]} />
			</bufferGeometry>
			<pointsMaterial size={0.025} color="#9fb3c8" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
		</points>
	);
}

type Labels = RefObject<(HTMLSpanElement | null)[]>;

function Graph({
	hovered,
	setHovered,
	labels,
}: {
	hovered: string | null;
	setHovered: (id: string | null) => void;
	labels: Labels;
}) {
	const group = useRef<THREE.Group>(null);
	const { size, viewport, camera } = useThree();
	const v = useMemo(() => new THREE.Vector3(), []);
	// Graph is ~6.9 units wide incl. labels: shrink it to fit narrow cards.
	const fit = Math.min(1, viewport.width / 6.9, viewport.height / 5.4);

	const connected = useMemo(() => {
		if (!hovered) return null;
		const set = new Set<string>([hovered]);
		edges.forEach(([a, b]) => {
			if (a === hovered) set.add(b);
			if (b === hovered) set.add(a);
		});
		return set;
	}, [hovered]);

	useFrame(({ pointer, clock }, dt) => {
		if (!group.current) return;
		const idle = Math.sin(clock.elapsedTime * 0.25) * 0.25;
		const ty = pointer.x * 0.45 + idle;
		const tx = -pointer.y * 0.25;
		group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, ty, 3, dt);
		group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, tx, 3, dt);
		group.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.06;
		group.current.updateMatrixWorld();

		// Project every node to screen space and move its DOM label there.
		nodes.forEach((n, i) => {
			const el = labels.current?.[i];
			if (!el) return;
			v.set(...n.pos).applyMatrix4(group.current!.matrixWorld).project(camera);
			const x = ((v.x + 1) / 2) * size.width;
			const y = ((1 - v.y) / 2) * size.height;
			el.style.transform = `translate3d(${x}px, ${y - 18 * fit}px, 0) translate(-50%, -100%)`;
		});
	});

	return (
		<group ref={group} scale={fit}>
			{edges.map(([a, b], i) => (
				<Edge
					key={`${a}-${b}`}
					a={byId[a]}
					b={byId[b]}
					offset={i * 0.37}
					lit={!!hovered && (a === hovered || b === hovered)}
					dimmed={!!hovered && !(a === hovered || b === hovered)}
				/>
			))}
			{nodes.map((n) => (
				<Node key={n.id} node={n} active={hovered === n.id} dimmed={!!connected && !connected.has(n.id)} onHover={setHovered} />
			))}
		</group>
	);
}

export default function NetworkScene({
	active = true,
	hovered,
	onHover,
}: {
	active?: boolean;
	hovered: string | null;
	onHover: (id: string | null) => void;
}) {
	const [dustCount] = useState(() => (typeof window !== "undefined" && window.innerWidth < 768 ? 160 : 420));
	const labels = useRef<(HTMLSpanElement | null)[]>([]);

	const connected = useMemo(() => {
		if (!hovered) return null;
		const set = new Set<string>([hovered]);
		edges.forEach(([a, b]) => {
			if (a === hovered) set.add(b);
			if (b === hovered) set.add(a);
		});
		return set;
	}, [hovered]);

	return (
		<div className="absolute inset-0">
		<Canvas
			frameloop={active ? "always" : "never"}
			dpr={[1, 1.75]}
			camera={{ position: [0, 0, 7], fov: 45 }}
			gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
			onPointerMissed={() => onHover(null)}
		>
			<Dust count={dustCount} />
			<Graph hovered={hovered} setHovered={onHover} labels={labels} />
		</Canvas>
			<div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
				{nodes.map((n, i) => (
					<span
						key={n.id}
						ref={(el) => {
							labels.current[i] = el;
						}}
						className={`absolute top-0 left-0 whitespace-nowrap font-mono text-[10px] tracking-wide transition-colors duration-300 will-change-transform sm:text-[11px] ${
							hovered === n.id ? "text-white" : connected && !connected.has(n.id) ? "text-white/20" : "text-white/60"
						}`}
					>
						{n.label}
					</span>
				))}
			</div>
		</div>
	);
}
