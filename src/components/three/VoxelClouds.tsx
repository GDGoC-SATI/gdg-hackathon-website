import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CloudBlockProps {
  position: [number, number, number];
}

const CloudBlock = ({ position }: CloudBlockProps) => (
  <mesh position={position}>
    <boxGeometry args={[1, 0.5, 1]} />
    <meshStandardMaterial 
      color="#FFFFFF" 
      transparent 
      opacity={0.9}
      roughness={1}
    />
  </mesh>
);

// Generate a Minecraft-style blocky cloud shape
const generateCloudShape = (baseX: number, baseY: number, baseZ: number): [number, number, number][] => {
  const blocks: [number, number, number][] = [];
  
  // Simple cloud pattern - rectangular with some variation
  const patterns = [
    // Main body
    [0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0],
    [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
    // Extensions
    [-1, 0, 0], [4, 0, 0],
    [1, 0, 2], [2, 0, 2],
  ];
  
  patterns.forEach(([x, y, z]) => {
    blocks.push([baseX + x, baseY + y, baseZ + z]);
  });
  
  return blocks;
};

interface VoxelCloudProps {
  initialPosition: [number, number, number];
  speed: number;
  resetX: number;
  startX: number;
}

const VoxelCloud = ({ initialPosition, speed, resetX, startX }: VoxelCloudProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const cloudBlocks = useMemo(() => generateCloudShape(0, 0, 0), []);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.x += speed;
      
      // Reset position when cloud moves too far
      if (groupRef.current.position.x > resetX) {
        groupRef.current.position.x = startX;
      }
    }
  });
  
  return (
    <group ref={groupRef} position={initialPosition}>
      {cloudBlocks.map((pos, i) => (
        <CloudBlock key={i} position={pos} />
      ))}
    </group>
  );
};

const VoxelClouds = () => {
  const clouds = useMemo(() => [
    { position: [-15, 4, -10] as [number, number, number], speed: 0.008 },
    { position: [-5, 5, -15] as [number, number, number], speed: 0.006 },
    { position: [8, 3.5, -12] as [number, number, number], speed: 0.007 },
    { position: [20, 4.5, -18] as [number, number, number], speed: 0.005 },
    { position: [-20, 5.5, -20] as [number, number, number], speed: 0.009 },
    { position: [0, 6, -25] as [number, number, number], speed: 0.004 },
  ], []);
  
  return (
    <group>
      {clouds.map((cloud, i) => (
        <VoxelCloud 
          key={i}
          initialPosition={cloud.position}
          speed={cloud.speed}
          resetX={30}
          startX={-30}
        />
      ))}
    </group>
  );
};

export default VoxelClouds;
