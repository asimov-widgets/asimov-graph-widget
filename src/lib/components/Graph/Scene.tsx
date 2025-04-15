import { Canvas } from '@react-three/fiber'
import { TrackballControls } from '@react-three/drei'
import type { CanvasProps, CameraProps, Color } from '@react-three/fiber'
import type { GraphProps } from 'r3f-forcegraph'

/**
 * GraphSceneProps describes all configurable properties for the GraphScene component:
 *
 * @property canvasProps              Additional props for the Canvas component (e.g., style, className).
 * @property canvasCameraControl      Configuration object for the react-three-fiber camera (position, FOV, etc.).
 * @property canvasKey                Unique key applied to the Canvas component.
 * @property enableTrackball          Whether or not to enable the Drei TrackballControls.
 * @property numDimensions            Whether the scene should be rendered in 2D or 3D.
 * @property ambientLightColor        The color of the ambient light in the scene (Hex or named color).
 * @property ambientLightIntensity    The brightness factor for the ambient light.
 * @property directionalLightIntensity The brightness for the directional light in the scene.
 * @property children                 Child components to be rendered inside the Canvas.
 */
export interface GraphSceneProps {
  canvasProps?: CanvasProps
  canvasCameraControl?: CameraProps
  canvasKey?: string
  enableTrackball?: boolean
  numDimensions?: GraphProps['numDimensions']
  ambientLightColor?: Color
  ambientLightIntensity?: number
  directionalLightIntensity?: number
  children?: React.ReactNode
}

export const GraphScene: React.FC<GraphSceneProps> = ({
  canvasProps,
  canvasCameraControl,
  canvasKey = 'graph-canvas',
  enableTrackball = true,
  numDimensions = 3,
  ambientLightColor = 0xcccccc,
  ambientLightIntensity = Math.PI,
  directionalLightIntensity = 0.6 * Math.PI,
  children
}) => {
  let cameraConfig= {}

  switch (numDimensions) {
    case 2:
      cameraConfig = {
        camera: {
          position: [0, 0, 180],
          far: 5000,
        },
      }
      break
    case 3:
      cameraConfig = {
        flat: true,
        camera: {
          position: [0, 0, 180],
          far: 5000,
          ...canvasCameraControl,
        },
      }
      break
    default:
      throw new Error(`Unsupported numDimensions value: ${numDimensions}`)
  }

  return (
    <Canvas
      {...canvasProps}
      {...cameraConfig}
      key={canvasKey}
    >
      {enableTrackball && (
        <TrackballControls noRotate={numDimensions === 2} />
      )}

      <ambientLight color={ambientLightColor} intensity={ambientLightIntensity} />

      <directionalLight intensity={directionalLightIntensity} />
      {/* {numDimensions === 3 && (
      )} */}

      {children}
    </Canvas>
  )
}
