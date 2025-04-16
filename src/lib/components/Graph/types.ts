import type { GraphData, ForceGraphProps as Graph2dProps } from 'react-force-graph-2d'
import type { ForceGraphProps as Graph3dProps } from 'react-force-graph-3d'

/**
 * BaseGraphVizProps defines the common properties shared by both 2D and 3D GraphViz variants.
 *
 * @property {GraphData} graphData - The data containing nodes and links to be visualized.
 * @property {(node: GraphData['nodes'][number]) => void} [onClick] - Callback invoked when a node is clicked.
 * @property {GraphData['nodes'][number]} [activeNode] - A reference to the currently active node (highlighted).
 * @property {string | number} [rootId] - The root node ID used to determine initial collapsed/unfolded states.
 * @property {boolean} [collapsible=true] - Indicates whether nodes can be collapsed or expanded.
 */
export interface BaseGraphVizProps {
  graphData: GraphData
  onClick?: (node: GraphData['nodes'][number]) => void
  activeNode?: GraphData['nodes'][number]
  rootId?: string | number
  collapsible?: boolean
}

/**
 * GraphVizProps2D defines the properties for rendering a 2D force-directed graph.
 *
 * @property {2} numDimensions - Must be set to 2 for 2D visualization.
 * @property {Graph2dProps} [graphProps] - Props passed directly to react-force-graph-2d.
 */
export interface GraphVizProps2D extends BaseGraphVizProps {
  numDimensions: 2
  graphProps?: Graph2dProps
}

/**
 * GraphVizProps3D defines the properties for rendering a 3D force-directed graph.
 *
 * @property {3} numDimensions - Must be set to 3 for 3D visualization.
 * @property {Graph3dProps} [graphProps] - Props passed directly to react-force-graph-3d.
 */
export interface GraphVizProps3D extends BaseGraphVizProps {
  numDimensions: 3
  graphProps?: Graph3dProps
}

/**
 * GraphVizProps provides a union type that conditionally holds 2D or 3D props
 * depending on the value of numDimensions.
 */
export type GraphVizProps = GraphVizProps2D | GraphVizProps3D

/**
 * GraphViewProps describes all configurable properties for the high-level GraphView component.
 *
 * @property {GraphData} data - The graph data (nodes/links) to visualize.
 * @property {(node: GraphData['nodes'][number]) => void} [onNodeClick] - Callback triggered on node clicks.
 * @property {GraphData['nodes'][number]} [activeNode] - A node to visually highlight if necessary.
 * @property {string} [className] - Additional CSS class(es) applied to the container.
 * @property {React.CSSProperties} [styles] - Inline CSS properties for the container.
 * @property {boolean} [collapsible=true] - Whether nodes can be collapsed in the graph view.
 * @property {2 | 3} [numDimensions=3] - Renders a 2D or 3D force graph.
 * @property {GraphVizProps} [graphProps] - Additional props delegated to react-force-graph (2D or 3D).
 */
export interface GraphViewProps {
  data: GraphData
  onNodeClick?: (node: GraphData['nodes'][number]) => void
  activeNode?: GraphData['nodes'][number]
  className?: string
  styles?: React.CSSProperties
  collapsible?: boolean
  numDimensions?: 2 | 3
  graphProps?: GraphVizProps
}
