import React, { Suspense } from 'react'
import type { GraphData, GraphProps } from 'r3f-forcegraph'
import { GraphViz } from './GraphViz'
import { GraphScene, type GraphSceneProps } from './Scene'

/**
 * GraphViewProps describes all configurable properties for the GraphView component:
 *
 * @property data                      The graph data containing nodes and links (force-directed).
 * @property onNodeClick               Callback when a node is clicked. Receives the node data as an argument.
 * @property activeNode                A reference to a currently active node. Can be used to highlight or track a node.
 * @property className                 Additional CSS classes applied at the root container level for style/layout.
 * @property styles                    Inline styles applied to the root container.
 * @property sceneProps                Additional props for the GraphScene component (e.g., lighting, camera).
 * @property collapsible               Whether the graph nodes can be collapsed or not.
 */
export interface GraphViewProps {
  data: GraphData
  onNodeClick?: (node: GraphData['nodes'][number]) => void
  activeNode?: GraphData['nodes'][number]
  className?: string
  styles?: React.CSSProperties
  sceneProps?: GraphSceneProps
  collapsible?: boolean // Whether the graph nodes can be collapsed or not
  graphProps?: GraphProps // Additional props for the GraphViz component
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
  sceneProps,
  collapsible,
  graphProps,
}) => {
  return (
    <div className={`relative ${className}`} style={styles}>
      <GraphScene {...sceneProps} numDimensions={graphProps?.numDimensions}>
        <Suspense fallback={null}>
          <GraphViz
            graphData={data}
            onClick={onNodeClick}
            activeNode={activeNode}
            collapsible={collapsible}
            graphProps={graphProps}
          />
        </Suspense>
      </GraphScene>
    </div>
  )
}
