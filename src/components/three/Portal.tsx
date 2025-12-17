import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface PortalProps {
  onClick: () => void;
  isTransitioning: boolean;
}

// Custom shader for the portal liquid effect
const portalVertexShader = `
  varying vec2 vUv;
  varying float vTime;
  uniform float uTime;
  
  void main() {
    vUv = uv;
    vTime = uTime;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const portalFragmentShader = `
  varying vec2 vUv;
  varying float vTime;
  uniform float uTime;
  
  // Simplex noise function
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
  
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  
  void main() {
    vec2 uv = vUv;
    
    // Create swirling effect
    float noise1 = snoise(uv * 3.0 + uTime * 0.5);
    float noise2 = snoise(uv * 5.0 - uTime * 0.3);
    float noise3 = snoise(uv * 8.0 + uTime * 0.7);
    
    float combinedNoise = (noise1 + noise2 * 0.5 + noise3 * 0.25) / 1.75;
    
    // Portal colors (purple spectrum)
    vec3 color1 = vec3(0.54, 0.17, 0.89); // Purple
    vec3 color2 = vec3(0.29, 0.0, 0.51);  // Dark purple
    vec3 color3 = vec3(0.8, 0.4, 1.0);    // Light purple/pink
    
    // Mix colors based on noise
    vec3 finalColor = mix(color1, color2, combinedNoise * 0.5 + 0.5);
    finalColor = mix(finalColor, color3, pow(combinedNoise * 0.5 + 0.5, 3.0));
    
    // Add glow effect at edges
    float edgeDist = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    float edgeGlow = smoothstep(0.0, 0.15, edgeDist);
    finalColor += vec3(0.3, 0.1, 0.5) * (1.0 - edgeGlow);
    
    // Pulsing alpha
    float alpha = 0.85 + 0.15 * sin(uTime * 2.0);
    
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

// Cohesive obsidian frame - watertight structure
const ObsidianFrame = () => {
  const obsidianMaterial = useMemo(() => (
    <meshStandardMaterial 
      color="#1a0a2e" 
      roughness={0.3}
      metalness={0.7}
      emissive="#2d1b4e"
      emissiveIntensity={0.15}
    />
  ), []);

  const blockSize = 0.4;
  const frameWidth = 3; // blocks wide inner
  const frameHeight = 4; // blocks tall inner
  
  return (
    <group>
      {/* Bottom row - solid base */}
      {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((x, i) => (
        <mesh key={`bottom-${i}`} position={[x * blockSize, -frameHeight/2 * blockSize - blockSize/2, 0]}>
          <boxGeometry args={[blockSize, blockSize, blockSize]} />
          {obsidianMaterial}
        </mesh>
      ))}
      
      {/* Top row - solid top */}
      {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((x, i) => (
        <mesh key={`top-${i}`} position={[x * blockSize, frameHeight/2 * blockSize + blockSize/2, 0]}>
          <boxGeometry args={[blockSize, blockSize, blockSize]} />
          {obsidianMaterial}
        </mesh>
      ))}
      
      {/* Left pillar - continuous */}
      {[-1.5, -0.5, 0.5, 1.5].map((y, i) => (
        <mesh key={`left-${i}`} position={[-1.5 * blockSize, y * blockSize, 0]}>
          <boxGeometry args={[blockSize, blockSize, blockSize]} />
          {obsidianMaterial}
        </mesh>
      ))}
      
      {/* Right pillar - continuous */}
      {[-1.5, -0.5, 0.5, 1.5].map((y, i) => (
        <mesh key={`right-${i}`} position={[1.5 * blockSize, y * blockSize, 0]}>
          <boxGeometry args={[blockSize, blockSize, blockSize]} />
          {obsidianMaterial}
        </mesh>
      ))}

      {/* Inner edge blocks for depth */}
      {/* Left inner edge */}
      {[-1, 0, 1].map((y, i) => (
        <mesh key={`left-inner-${i}`} position={[-1.1 * blockSize, y * blockSize, -blockSize * 0.3]}>
          <boxGeometry args={[blockSize * 0.3, blockSize, blockSize * 0.4]} />
          {obsidianMaterial}
        </mesh>
      ))}
      
      {/* Right inner edge */}
      {[-1, 0, 1].map((y, i) => (
        <mesh key={`right-inner-${i}`} position={[1.1 * blockSize, y * blockSize, -blockSize * 0.3]}>
          <boxGeometry args={[blockSize * 0.3, blockSize, blockSize * 0.4]} />
          {obsidianMaterial}
        </mesh>
      ))}
    </group>
  );
};

const Portal = ({ onClick, isTransitioning }: PortalProps) => {
  const portalRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 }
  }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (groupRef.current && !isTransitioning) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  const blockSize = 0.4;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Obsidian Frame */}
      <ObsidianFrame />
      
      {/* Portal Surface */}
      <mesh 
        ref={portalRef}
        position={[0, 0, 0]}
        onClick={onClick}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'default'}
      >
        <planeGeometry args={[blockSize * 2.4, blockSize * 3.6]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={portalVertexShader}
          fragmentShader={portalFragmentShader}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Portal particles */}
      <Sparkles
        count={100}
        size={2}
        scale={[1.2, 1.8, 0.5]}
        position={[0, 0, 0.2]}
        color="#8A2BE2"
        speed={0.5}
      />
      
      {/* Outer glow particles */}
      <Sparkles
        count={50}
        size={3}
        scale={[2, 2.5, 1]}
        position={[0, 0, 0]}
        color="#DDA0DD"
        speed={0.3}
      />
      
      {/* Point light for portal glow */}
      <pointLight position={[0, 0, 1]} intensity={2} color="#8A2BE2" distance={5} />
      <pointLight position={[0, 0, -0.5]} intensity={1} color="#4B0082" distance={3} />
    </group>
  );
};

export default Portal;
