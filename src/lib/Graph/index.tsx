import React, { Suspense } from 'react'
import { GraphViz } from './GraphViz'
import type { GraphViewProps } from './types'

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
  collapsible,
  numDimensions = 3,
  graphProps,
  variant,
  nodeLabelOptions
}) => {
  return (
    <div className={`relative ${className}`} style={styles}>
      <Suspense fallback={null}>
        <GraphViz
          data={data}
          onNodeClick={onNodeClick}
          activeNode={activeNode}
          collapsible={collapsible}
          numDimensions={numDimensions}
          graphProps={graphProps}
          variant={variant}
          nodeLabelOptions={nodeLabelOptions}
        />
      </Suspense>
    </div>
  )
}
