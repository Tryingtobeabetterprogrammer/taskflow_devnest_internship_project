import React, { useRef, useEffect } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

export const BaseGoku = (props) => {
  const group = useRef()
  const { scene, animations } = useGLTF('/models/goku_rigged__animated.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    if (actions) {
      const firstAction = Object.values(actions)[0]
      if (firstAction) firstAction.play()
    }
  }, [actions])

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  )
}

export const SSJGoku = (props) => {
  const group = useRef()
  const { scene, animations } = useGLTF('/models/goku_ssj.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    if (actions) {
      const firstAction = Object.values(actions)[0]
      if (firstAction) firstAction.play()
    }
  }, [actions])

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload('/models/goku_rigged__animated.glb')
useGLTF.preload('/models/goku_ssj.glb')
