import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';

const AnimatedSphere = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = time * 0.2;
            meshRef.current.rotation.y = time * 0.3;
        }
    });

    return (
        <Sphere args={[1, 100, 200]} scale={2} ref={meshRef}>
            <MeshDistortMaterial
                color="#4A7C4F"
                attach="material"
                distort={0.4} // Strength, 0 disables the effect (default=1)
                speed={2} // Speed (default=1)
                roughness={0.4}
            />
        </Sphere>
    );
};

const ThreeScene = () => {
    return (
        <Canvas className="h-full w-full" camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} />
            <AnimatedSphere />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
    );
};

export default ThreeScene;
