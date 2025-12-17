import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Stars, 
  Cloud, 
  Environment,
  Float,
  Sparkles
} from '@react-three/drei';
import * as THREE from 'three';
import Portal from './Portal';

interface SceneProps {
  inNether: boolean;
  onPortalClick: () => void;
  isTransitioning: boolean;
}

// Animated camera that zooms into portal
const AnimatedCamera = ({ isTransitioning, inNether }: { isTransitioning: boolean; inNether: boolean }) => {
  const { camera } = useThree();
  const targetZ = useRef(5);
  
  useEffect(() => {
    if (isTransitioning) {
      targetZ.current = -2;
    } else {
      targetZ.current = inNether ? 8 : 5;
    }
  }, [isTransitioning, inNether]);

  useFrame(() => {
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ.current, 0.05);
  });

  return null;
};

// Overworld environment
const OverworldEnvironment = () => {
  return (
    <>
      {/* Sky color */}
      <color attach="background" args={['#75A9F9']} />
      
      {/* Ambient light - simulating daylight */}
      <ambientLight intensity={0.6} />
      
      {/* Main sun light */}
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.2} 
        color="#FFF8E7"
        castShadow
      />
      
      {/* Hemisphere light for sky/ground color */}
      <hemisphereLight 
        args={['#87CEEB', '#56AC4D', 0.6]} 
        position={[0, 50, 0]} 
      />
      
      {/* Blocky clouds */}
      <group position={[0, 3, -5]}>
        <Cloud 
          opacity={0.8} 
          speed={0.2} 
          segments={20}
          bounds={[10, 2, 2]}
          color="#FFFFFF"
        />
      </group>
      
      {/* Stars (faint, day sky) */}
      <Stars 
        radius={100} 
        depth={50} 
        count={500} 
        factor={2} 
        saturation={0} 
        fade 
        speed={0.5}
      />
      
      {/* Ground plane hint */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#56AC4D" opacity={0.3} transparent />
      </mesh>
    </>
  );
};

// Nether environment
const NetherEnvironment = () => {
  return (
    <>
      {/* Dark red background */}
      <color attach="background" args={['#200505']} />
      
      {/* Fog effect */}
      <fog attach="fog" args={['#300505', 5, 25]} />
      
      {/* Dim ambient light */}
      <ambientLight intensity={0.2} color="#FF4500" />
      
      {/* Red point lights */}
      <pointLight position={[5, 5, 5]} intensity={1} color="#FF4500" distance={20} />
      <pointLight position={[-5, 3, -5]} intensity={0.8} color="#FF6600" distance={15} />
      <pointLight position={[0, -2, 0]} intensity={1.5} color="#FFAA00" distance={10} />
      
      {/* Ember particles */}
      <Sparkles
        count={200}
        size={3}
        scale={[20, 20, 20]}
        position={[0, 0, 0]}
        color="#FF6600"
        speed={0.8}
      />
      
      {/* Additional lava glow particles */}
      <Sparkles
        count={100}
        size={5}
        scale={[15, 10, 15]}
        position={[0, -3, 0]}
        color="#FFAA00"
        speed={0.3}
      />
    </>
  );
};

// Floating blocks for decoration
const FloatingBlocks = ({ inNether }: { inNether: boolean }) => {
  const blocksRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (blocksRef.current) {
      blocksRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  const blockColor = inNether ? '#8B0000' : '#56AC4D';
  const positions: [number, number, number][] = [
    [-4, 1, -4],
    [4, -1, -5],
    [-3, -1.5, -3],
    [3.5, 0.5, -4],
    [-2.5, 2, -6],
  ];

  return (
    <group ref={blocksRef}>
      {positions.map((pos, i) => (
        <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={pos}>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial 
              color={blockColor} 
              roughness={0.8}
              emissive={inNether ? '#FF4500' : '#228B22'}
              emissiveIntensity={inNether ? 0.3 : 0.1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

const SceneContent = ({ inNether, onPortalClick, isTransitioning }: SceneProps) => {
  return (
    <>
      <AnimatedCamera isTransitioning={isTransitioning} inNether={inNether} />
      
      {inNether ? <NetherEnvironment /> : <OverworldEnvironment />}
      
      {!inNether && !isTransitioning && (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <Portal onClick={onPortalClick} isTransitioning={isTransitioning} />
        </Float>
      )}
      
      <FloatingBlocks inNether={inNether} />
    </>
  );
};

const Scene = ({ inNether, onPortalClick, isTransitioning }: SceneProps) => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <SceneContent 
            inNether={inNether} 
            onPortalClick={onPortalClick}
            isTransitioning={isTransitioning}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene;
