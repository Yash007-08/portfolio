import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, TorusKnot } from '@react-three/drei';

const KineticMatteSpline = ({ isMobile }) => {
  const meshRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      };
    };
    
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [isMobile]);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle continuous fluid rotation
      meshRef.current.rotation.x += 0.0015;
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.z += 0.001;
      
      if (!isMobile) {
        // Smooth interpolation towards cursor for parallax depth
        const targetX = mouseRef.current.x * 0.5;
        const targetY = mouseRef.current.y * 0.5;
        
        meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.03;
        meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.03;
      }
    }
  });

  const tubularSegments = isMobile ? 64 : 256;
  const radialSegments = isMobile ? 12 : 32;

  return (
    <Float speed={1.5} rotationIntensity={isMobile ? 0 : 0.2} floatIntensity={isMobile ? 0 : 0.5}>
      {/* 
        TorusKnot makes a great "spline/coil" look.
        args: [radius, tube, tubularSegments, radialSegments, p, q] 
      */}
      <TorusKnot ref={meshRef} args={[3, 0.4, tubularSegments, radialSegments, 3, 4]} position={[0, 0, -2]}>
        <meshPhysicalMaterial
          color="#0a0510" /* Very subtle deep purple/black */
          roughness={0.9} /* Matte finish */
          metalness={0.1}
          clearcoat={0.05}
          clearcoatRoughness={1}
        />
      </TorusKnot>
    </Float>
  );
};

export const Background3D = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="canvas-container" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={isMobile ? 1 : [1, 2]}
        gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#8B5CF6" /> {/* Soft Purple highlight */}
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#14B8A6" /> {/* Teal highlight */}
        <Environment preset="city" />
        <KineticMatteSpline isMobile={isMobile} />
      </Canvas>
    </div>
  );
};
