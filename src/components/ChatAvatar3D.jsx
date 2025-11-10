import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment } from '@react-three/drei';

// Realistic small head + button rim for the avatar button
const Head = () => {
  const ref = useRef();
  useFrame((state, delta) => {
    // gentle idle motion
    ref.current.rotation.y += delta * 0.4;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime / 5.5) * 0.035;
  });

  return (
    <group ref={ref}>
      {/* Head */}
      <mesh castShadow receiveShadow position={[0, 0.06, 0]} scale={[1, 1.08, 0.96]}> 
        <sphereGeometry args={[0.7, 64, 64]} />
        <meshPhysicalMaterial
          color="#f2d3c2"
          metalness={0.02}
          roughness={0.35}
          clearcoat={0.5}
          clearcoatRoughness={0.1}
        />
      </mesh>

      <mesh castShadow receiveShadow position={[0, 0.08, 0]}>
        <sphereGeometry args={[0.705, 64, 64, 0, Math.PI * 2, 0, 1.25]} />
        <meshStandardMaterial color="#3b2a1f" roughness={0.65} metalness={0.05} />
      </mesh>

      {/* Nose */}
      <mesh castShadow position={[0, -0.06, 0.68]}> 
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshPhysicalMaterial color="#e8c3b0" metalness={0.02} roughness={0.4} />
      </mesh>

      {/* Eyes (sclera) */}
      <mesh castShadow position={[-0.24, 0.1, 0.62]}> 
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.25} metalness={0.0} clearcoat={0.6} clearcoatRoughness={0.1} />
      </mesh>
      <mesh castShadow position={[0.24, 0.1, 0.62]}> 
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.25} metalness={0.0} clearcoat={0.6} clearcoatRoughness={0.1} />
      </mesh>

      {/* Iris */}
      <mesh position={[-0.24, 0.1, 0.692]}> 
        <sphereGeometry args={[0.045, 20, 20]} />
        <meshStandardMaterial color="#3a6ea5" emissive="#1a3e66" emissiveIntensity={0.12} roughness={0.35} metalness={0.05} />
      </mesh>
      <mesh position={[0.24, 0.1, 0.692]}> 
        <sphereGeometry args={[0.045, 20, 20]} />
        <meshStandardMaterial color="#3a6ea5" emissive="#1a3e66" emissiveIntensity={0.12} roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Eyelid arcs */}
      <mesh position={[-0.24, 0.1, 0.701]}> 
        <ringGeometry args={[0.087, 0.098, 32, 1, Math.PI * 0.05, Math.PI * 0.85]} />
        <meshStandardMaterial color="#d9b7a7" roughness={0.6} metalness={0.0} />
      </mesh>
      <mesh position={[0.24, 0.1, 0.701]}> 
        <ringGeometry args={[0.087, 0.098, 32, 1, Math.PI * 0.05, Math.PI * 0.85]} />
        <meshStandardMaterial color="#d9b7a7" roughness={0.6} metalness={0.0} />
      </mesh>

      {/* Pupils */}
      <mesh position={[-0.24, 0.1, 0.715]}> 
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshStandardMaterial color="#111111" emissive="#222222" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0.24, 0.1, 0.715]}> 
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshStandardMaterial color="#111111" emissive="#222222" emissiveIntensity={0.25} />
      </mesh>

      {/* Cornea gloss */}
      <mesh position={[-0.24, 0.1, 0.62]}> 
        <sphereGeometry args={[0.091, 24, 24]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.08} metalness={0.0} roughness={0.02} clearcoat={1} clearcoatRoughness={0.02} />
      </mesh>
      <mesh position={[0.24, 0.1, 0.62]}> 
        <sphereGeometry args={[0.091, 24, 24]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.08} metalness={0.0} roughness={0.02} clearcoat={1} clearcoatRoughness={0.02} />
      </mesh>

      {/* Subtle curved mouth */}
      <mesh position={[0, -0.24, 0.64]} rotation={[Math.PI / 2, 0, 0]}> 
        <torusGeometry args={[0.22, 0.018, 12, 48, Math.PI]} />
        <meshStandardMaterial color="#7a48e6" emissive="#6b3fe0" emissiveIntensity={0.35} roughness={0.4} metalness={0.1} />
      </mesh>
    </group>
  );
};

const Rim = () => (
  <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.95, 0]}> 
    <torusGeometry args={[1.05, 0.08, 16, 64]} />
    <meshPhysicalMaterial color="#1f1b2e" metalness={0.6} roughness={0.25} clearcoat={0.2} />
  </mesh>
);

const ChatAvatar3D = ({ onClick }) => {
  // rotation and drag handled inside the canvas using pointer events
  const groupRef = React.createRef();
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let totalMovement = 0;

  const onPointerDown = (e) => {
    // start capturing pointer movement
    dragging = true;
    totalMovement = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    // capture pointer to this window
    (e.target || window).setPointerCapture && (e.target || window).setPointerCapture(e.pointerId);

    const onPointerMove = (ev) => {
      if (!dragging) return;
      const dx = ev.clientX - lastX;
      const dy = ev.clientY - lastY;
      totalMovement += Math.abs(dx) + Math.abs(dy);
      lastX = ev.clientX;
      lastY = ev.clientY;
      if (groupRef.current) {
        groupRef.current.rotation.y += dx * 0.01;
        groupRef.current.rotation.x += dy * 0.008;
        // clamp x rotation
        groupRef.current.rotation.x = Math.max(Math.min(groupRef.current.rotation.x, 0.6), -0.6);
      }
    };

    const onPointerUp = (ev) => {
      dragging = false;
      try {
        (e.target || window).releasePointerCapture && (e.target || window).releasePointerCapture(e.pointerId);
      } catch (err) {}
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      // if it was effectively a click (small movement) call onClick
      if (totalMovement < 6 && typeof onClick === 'function') {
        onClick();
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 40 }}
      style={{ width: 64, height: 64, borderRadius: '999px' }}
      className="pointer-events-auto"
      onPointerDown={onPointerDown}
    >
      <color attach="background" args={["transparent"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 4, 5]} intensity={0.9} />
      {/* warm rim/back light */}
      <directionalLight position={[-2, 1, -2]} intensity={0.55} color="#ffb199" />
      <Float floatIntensity={0.6} rotationIntensity={0.2}>
        <group ref={groupRef}>
          <Head />
          <Rim />
        </group>
      </Float>

      <ContactShadows position={[0, -0.95, 0]} opacity={0.4} blur={1.2} far={1.5} />
      <Environment preset="city" />
    </Canvas>
  );
};

export default ChatAvatar3D;
