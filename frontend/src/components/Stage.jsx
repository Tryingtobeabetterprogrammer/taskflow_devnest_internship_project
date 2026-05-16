import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Center } from '@react-three/drei'
import { BaseGoku, SSJGoku } from './GokuModel'
import './Stage.css'

const Stage = ({ totalXP }) => {
  const isSSJ = totalXP >= 100
  const characterName = isSSJ ? 'GOKU SSJ' : 'GOKU'

  return (
    <div className="stage-container">
      <div className="spotlight"></div>

      <div className="character-info">
        <h2 className="character-name">{characterName}</h2>
        <p className="character-xp">XP: {totalXP}</p>
      </div>

      <div className="three-canvas-container">
        <Canvas shadows camera={{ position: [0, 0, 20], fov: 25 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={2.7} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={5} />

            <Center bottom position={[0, 1.9, 0]}>
              {isSSJ ? (
                <SSJGoku scale={0.6} />
              ) : (
                <BaseGoku scale={1.5} />
              )}
            </Center>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableRotate={true}
              minPolarAngle={Math.PI / 2.1}
              maxPolarAngle={Math.PI / 2.1}
              makeDefault
            />
          </Suspense>
        </Canvas>
      </div>

      <div className="pedestal">
        <div className="tier tier-1"></div>
        <div className="tier tier-2"></div>
        <div className="tier tier-3"></div>
      </div>
    </div>
  )
}

export default Stage
