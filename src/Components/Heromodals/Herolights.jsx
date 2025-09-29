import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Herolights() {
  const mainLightRef = useRef()
  const accentLight1Ref = useRef()
  const accentLight2Ref = useRef()
  const colorLightRef = useRef()

  // Animate lights for dynamic effect
  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    // Gentle pulsing for main light
    if (mainLightRef.current) {
      mainLightRef.current.intensity = 150 + Math.sin(time * 0.5) * 30
    }
    
    // Color-changing accent light
    if (accentLight1Ref.current) {
      accentLight1Ref.current.intensity = 100 + Math.sin(time * 0.8) * 20
      accentLight1Ref.current.color.setHSL((time * 0.1) % 1, 0.7, 0.6)
    }
    
    // Rotating accent light
    if (accentLight2Ref.current) {
      accentLight2Ref.current.position.x = Math.cos(time * 0.3) * 4
      accentLight2Ref.current.position.z = Math.sin(time * 0.3) * 4
      accentLight2Ref.current.intensity = 80 + Math.cos(time * 0.6) * 25
    }
    
    // Pulsing color light
    if (colorLightRef.current) {
      colorLightRef.current.intensity = 60 + Math.sin(time * 1.2) * 25
    }
  })

  return (
    <>
      {/* Main key light with soft pulsing */}
      <spotLight 
        ref={mainLightRef}
        position={[4, 10, 6]}
        angle={0.25}
        intensity={150}
        penumbra={0.4}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-near={1}
      />
      
      {/* Dynamic color-changing accent light */}
      <spotLight 
        ref={accentLight1Ref}
        position={[-3, 8, 5]}
        angle={0.3}
        intensity={100}
        penumbra={0.5}
        color="#ff6b6b"
        castShadow
      />
      
      {/* Rotating dramatic accent light */}
      <spotLight 
        ref={accentLight2Ref}
        position={[4, 6, -3]}
        angle={0.4}
        intensity={80}
        penumbra={0.6}
        color="#4fc3f7"
        target-position={[0, 0, 0]}
      />
      
      {/* Atmospheric fill light */}
      <spotLight 
        position={[0, 12, 0]}
        angle={1.2}
        intensity={40}
        penumbra={1}
        color="#e1bee7"
        distance={20}
      />
      
      {/* Enhanced ambient lighting with color */}
      <ambientLight 
        intensity={0.3} 
        color="#2d1b69" 
      />
      
      {/* Rim light for dramatic silhouette */}
      <directionalLight
        position={[-8, 3, -8]}
        intensity={60}
        color="#ff4081"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      
      {/* Pulsing accent point light */}
      <pointLight
        ref={colorLightRef}
        position={[-2, 3, 4]}
        intensity={60}
        color="#00e676"
        distance={12}
        decay={1.5}
      />
      
      {/* Screen glow simulation - enhanced */}
      <pointLight
        position={[0.5, 2, 2.5]}
        intensity={80}
        color="#00bcd4"
        distance={10}
        decay={2}
      />
      
      {/* Additional colorful accent lights */}
      <pointLight
        position={[3, 1, -2]}
        intensity={45}
        color="#ff9800"
        distance={8}
        decay={2}
      />
      
      <pointLight
        position={[-3, 4, 1]}
        intensity={35}
        color="#9c27b0"
        distance={10}
        decay={1.8}
      />
      
      {/* Volumetric-style fill light */}
      <hemisphereLight
        skyColor="#667eea"
        groundColor="#764ba2"
        intensity={0.4}
      />
    </>
  )
}

export default Herolights
