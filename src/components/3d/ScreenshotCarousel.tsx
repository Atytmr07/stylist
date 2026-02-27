"use client";

import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, RoundedBox, Environment, Lightformer, ContactShadows, useTexture } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';
import { useDrag } from '@use-gesture/react';
import * as THREE from 'three';

interface CardProps {
    index: number;
    position: [number, number, number];
    title: string;
}

// ScreenContent component removed to use native Next.js/Threejs textures

function WebpageCard({ index, position, title }: CardProps) {
    const groupRef = useRef<THREE.Group>(null);
    const [hovered, setHovered] = useState(false);

    // Load native image texture based on index (1.jpeg, 2.jpeg...)
    const texture = useTexture(`/${index + 1}.jpeg`);

    useFrame((state, delta) => {
        if (groupRef.current) {
            // Simple subtle floating animation from the original implementation
            groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.15;
            groupRef.current.position.z = THREE.MathUtils.lerp(
                groupRef.current.position.z,
                hovered ? position[2] + 1 : position[2],
                0.1
            );

            // Subtle rotation on hover
            groupRef.current.rotation.y = THREE.MathUtils.lerp(
                groupRef.current.rotation.y,
                hovered ? -0.1 : 0.05 * Math.sin(index),
                0.1
            );
        }
    });

    return (
        <group position={position} ref={groupRef} scale={[1.3, 1.3, 1.3]}>
            {/* Phone Body Mockup */}
            <RoundedBox
                castShadow
                args={[2.5, 5, 0.15]}
                radius={0.15}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <meshPhysicalMaterial
                    color={"#1a1512"}
                    roughness={0.1}
                    metalness={0.8}
                    clearcoat={1}
                />
            </RoundedBox>

            {/* Screen Glass Base */}
            <RoundedBox position={[0, 0, 0.08]} args={[2.3, 4.8, 0.02]} radius={0.1}>
                <meshStandardMaterial color="#000000" roughness={0.05} metalness={0.9} />
            </RoundedBox>

            {/* Native WebGL Texture Overlay */}
            <mesh position={[0, 0, 0.091]}>
                <planeGeometry args={[2.28, 4.78]} />
                <meshBasicMaterial map={texture} toneMapped={false} />
            </mesh>


        </group>
    );
}

function WardrobeEnvironment() {
    return (
        <group position={[0, -4, -4]}>
            {/* Gold Clothing Rail */}
            <mesh position={[0, 4.5, -1]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
                <cylinderGeometry args={[0.08, 0.08, 50, 16]} />
                <meshStandardMaterial color="#C3A05A" roughness={0.3} metalness={0.8} />
            </mesh>

            {/* Ambient Base Shadow */}
            <ContactShadows resolution={1024} scale={20} blur={2.5} opacity={0.6} far={10} color="#000000" position={[0, 0.5, 0]} />
        </group>
    );
}

function CarouselContent() {
    const screens = ["Home", "Analysis", "Wardrobe", "Shopping", "Generator", "Insights"];
    const { viewport, size } = useThree((state) => state);

    // Manage horizontal scroll position with a spring
    const [{ x }, api] = useSpring(() => ({ x: 0, config: { mass: 1, tension: 200, friction: 30 } }));

    // The distance between cards is 4. Total width to scroll is 4 * 4 = 16.
    const spacing = 4;
    const totalWidth = spacing * (screens.length - 1);

    // Pixel to 3D unit conversion factor
    const factor = (size.width / viewport.width) * 1.5;

    const bind = useDrag(
        ({ offset: [ox] }) => {
            api.start({ x: ox / factor });
        },
        {
            from: () => [x.get() * factor, 0],
            bounds: { left: -totalWidth * factor, right: 0 },
            rubberband: true,
            axis: 'x',
            pointerEvents: true,
            filterTaps: true
        }
    );

    return (
        // @ts-ignore
        <a.group {...bind()} position-x={x}>
            {/* Catch-all invisible drag plane so dragging between phones doesn't drop the gesture */}
            <mesh position={[totalWidth / 2, 0, -1]}>
                <planeGeometry args={[totalWidth + 100, 100]} />
                <meshBasicMaterial opacity={0} transparent depthWrite={false} color="#000" />
            </mesh>

            {screens.map((screen, i) => (
                <WebpageCard
                    key={i}
                    index={i}
                    position={[(i * spacing), 0, i % 2 === 0 ? -1 : -2]}
                    title={screen}
                />
            ))}
        </a.group>
    );
}

export function ScreenshotCarousel() {
    return (
        <div className="w-full h-[650px] md:h-[750px] bg-gradient-to-b from-[#1A100B] to-[#0A0604] relative overflow-hidden flex flex-col pt-10 pb-6 touch-none select-none cursor-grab active:cursor-grabbing">
            {/* Luxury Gold Transition Divider */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C3A05A]/60 to-transparent shadow-[0_0_20px_rgba(195,160,90,0.5)] z-20" />

            <div className="w-full text-center z-10 pointer-events-none drop-shadow-md shrink-0 mb-6">
                <span className="text-[#C3A05A] uppercase tracking-widest text-xs font-semibold mb-2 block">
                    Inside The Closet
                </span>
                <h3 className="text-3xl font-heading text-[#F8F4EE] font-bold">The Experience</h3>
                <p className="text-[#E8E2D9] text-sm mt-3 font-body">Scroll to explore your digital wardrobe</p>
            </div>

            <div className="flex-1 w-full relative">
                <Canvas camera={{ position: [0, 0, 9.5], fov: 45 }} gl={{ antialias: true, toneMappingExposure: 1 }}>
                    {/* Background handles the CSS gradient */}

                    {/* Moodier Wardrobe Lighting */}
                    <ambientLight intensity={0.5} />
                    <spotLight position={[0, 10, 5]} angle={0.8} penumbra={1} intensity={1.5} color="#F8F4EE" castShadow />
                    <directionalLight position={[10, 5, 5]} intensity={0.8} color="#C3A05A" />

                    <Environment preset="city">
                        <Lightformer intensity={1} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={[20, 1, 1]} color="#C3A05A" />
                    </Environment>

                    <WardrobeEnvironment />

                    <CarouselContent />
                </Canvas>
            </div>

            {/* Scroll Indicator overlay */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none opacity-50 flex items-center gap-2 z-20">
                <div className="w-8 h-[1px] bg-[#E8E2D9]" />
                <span className="text-[#E8E2D9] text-xs uppercase tracking-widest font-bold drop-shadow-sm">Drag to Explore</span>
                <div className="w-8 h-[1px] bg-[#E8E2D9]" />
            </div>

            {/* Luxury Gold Transition Divider (Bottom) */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C3A05A]/60 to-transparent shadow-[0_0_20px_rgba(195,160,90,0.5)] z-20" />
        </div>
    );
}
