"use client";

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, PresentationControls, RoundedBox, Html, Environment, Lightformer, useTexture } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';
import * as THREE from 'three';

function PhoneModel() {
    const meshRef = useRef<THREE.Group>(null);
    const texture = useTexture('/hero.png');

    // Entrance spring animation spinning from below
    const { rotation, scale, yPosition } = useSpring({
        from: { rotation: [Math.PI, Math.PI, 0], scale: 0, yPosition: -5 },
        to: { rotation: [0, 0, 0], scale: 1, yPosition: 0 },
        config: { mass: 2, tension: 70, friction: 35 },
        delay: 2400, // Waits for 2s preloader + 0.4s transition
    });

    // Subtle breathing animation
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
        }
    });

    return (
        // @ts-ignore
        <a.group rotation={rotation as any} scale={scale} position-y={yPosition}>
            <group ref={meshRef}>
                {/* Phone Body - Premium Ceramic / Brushed Metal */}
                <RoundedBox args={[2.5, 5.2, 0.25]} radius={0.25} smoothness={8} castShadow receiveShadow>
                    <meshPhysicalMaterial
                        color="#4B3C34"
                        roughness={0.15}
                        metalness={0.8}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                    />
                </RoundedBox>

                {/* Camera Bump (Back) */}
                <RoundedBox args={[0.8, 0.8, 0.3]} position={[-0.6, 1.8, -0.05]} radius={0.15} smoothness={4}>
                    <meshPhysicalMaterial color="#322620" roughness={0.4} metalness={0.8} />
                </RoundedBox>

                {/* Screen Glass */}
                <RoundedBox args={[2.3, 5.0, 0.26]} radius={0.2} smoothness={4} position={[0, 0, 0]}>
                    <meshPhysicalMaterial
                        color="#000000"
                        roughness={0}
                        metalness={0.8}
                        transmission={0.9}
                        thickness={0.5}
                    />
                </RoundedBox>

                {/* Native WebGL App Screen Texture! */}
                <mesh position={[0, 0, 0.14]}>
                    <planeGeometry args={[2.28, 4.98]} />
                    <meshBasicMaterial map={texture} toneMapped={false} />
                </mesh>
            </group>
        </a.group>
    );
}

export function HeroPhone() {
    return (
        <div className="w-full h-[500px] md:h-[600px]">
            <Canvas camera={{ position: [0, 0, 8.5], fov: 45 }} gl={{ antialias: true, toneMappingExposure: 1.2 }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 5]} intensity={2} />
                <directionalLight position={[-10, -10, -5]} intensity={1} />

                {/* Dramatic Studio Environment Mapping */}
                <Environment preset="city" environmentIntensity={0.8}>
                    <Lightformer intensity={4} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={[20, 1, 1]} />
                    <Lightformer intensity={2} rotation-y={Math.PI / 2} position={[10, 1, 0]} scale={[20, 1, 1]} />
                </Environment>

                <PresentationControls
                    global
                    rotation={[0.1, -0.4, 0]}
                    polar={[-0.2, 0.2]}
                    azimuth={[-0.5, 0.5]}
                    snap
                >
                    <Float rotationIntensity={1.5} floatIntensity={3} speed={1.5}>
                        <PhoneModel />
                    </Float>
                </PresentationControls>

                <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={10} blur={2.5} far={4} color="#3A2C24" />
            </Canvas>
        </div>
    );
}
