import React, { Suspense } from 'react'
import { type GraphData } from 'r3f-forcegraph'
import { Canvas, type CameraProps, type Color } from '@react-three/fiber'
import { TrackballControls } from '@react-three/drei'
import { ForceGraphViz } from './ForceGraphViz'

/**
 * GraphViewProps describes all configurable properties for the GraphView component:
 *
 * @property data                      The graph data containing nodes and links (force-directed).
 * @property onNodeClick               Callback when a node is clicked. Receives the node data as an argument.
 * @property activeNode                A reference to a currently active node. Can be used to highlight or track a node.
 * @property className                 Additional CSS classes applied at the root container level for style/layout.
 * @property styles                    Inline styles applied to the root container.
 * @property canvasCameraControl       Configuration object for the react-three-fiber camera (position, FOV, etc.).
 * @property canvasKey                 Unique key applied to the Canvas component.
 * @property enableTrackball           Whether or not to enable the Drei TrackballControls.
 * @property ambientLightColor         The color of the ambient light in the scene (Hex or named color).
 * @property ambientLightIntensity     The brightness factor for the ambient light.
 * @property directionalLightIntensity The brightness for the directional light in the scene.
 */
export interface GraphViewProps {
  data: GraphData
  onNodeClick?: (node: GraphData['nodes'][number]) => void
  activeNode?: GraphData['nodes'][number]
  className?: string
  styles?: React.CSSProperties
  canvasCameraControl?: CameraProps
  canvasKey?: string
  enableTrackball?: boolean
  ambientLightColor?: Color
  ambientLightIntensity?: number
  directionalLightIntensity?: number
}

/**
 * GraphView is a React component that renders a 3D force-directed graph using react-three-fiber.
 * It supports optional trackball controls, lighting adjustments, and a callback for node clicks.
 */
export const GraphView: React.FC<GraphViewProps> = ({
  data,
  onNodeClick,
  activeNode,
  className = '',
  styles,
  canvasCameraControl = { position: [0, 0, 180], far: 5000 },
  canvasKey = 'graph-canvas',
  enableTrackball = true,
  ambientLightColor = 0xcccccc,
  ambientLightIntensity = Math.PI,
  directionalLightIntensity = 0.6 * Math.PI,
}) => {
  return (
    <div className={`relative ${className}`} style={styles}>
      <Canvas flat camera={canvasCameraControl} key={canvasKey}>
        {enableTrackball && <TrackballControls />}
        <ambientLight color={ambientLightColor} intensity={ambientLightIntensity} />
        <directionalLight intensity={directionalLightIntensity} />
        <Suspense fallback={null}>
          <ForceGraphViz graphData={data} onClick={onNodeClick} activeNode={activeNode} />
        </Suspense>
      </Canvas>
    </div>
  )
}
