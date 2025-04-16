import type { GraphData } from 'react-force-graph-2d'

/**
 * GraphVizProps defines the configurable properties for the GraphViz component.
 *
 * @property {GraphData} graphData - The graph data containing nodes and links.
 * @property {(node: GraphData['nodes'][number]) => void} [onClick] - Callback when a node is clicked.
 * @property {GraphData['nodes'][number]} [activeNode] - A reference to a currently active node for highlighting.
 * @property {string | number} [rootId] - The ID of the root node used when pruning collapsed nodes.
 * @property {boolean} [collapsible=true] - Whether nodes can be collapsed to hide child nodes.
 * @property {2 | 3} [numDimensions=3] - The layout dimension (2D or 3D).
 */
export interface GraphVizProps {
  graphData: GraphData
  onClick?: (node: GraphData['nodes'][number]) => void
  activeNode?: GraphData['nodes'][number]
  rootId?: string | number
  collapsible?: boolean
  numDimensions?: 2 | 3
}

/**
 * GraphViewProps describes all configurable properties for the GraphView component.
 *
 * @property {GraphData} data - The complete graph data to visualize with nodes and links.
 * @property {(node: GraphData['nodes'][number]) => void} [onNodeClick] - Callback triggered on node clicks.
 * @property {GraphData['nodes'][number]} [activeNode] - A node to visually highlight if needed.
 * @property {string} [className] - Additional CSS classes for styling the outer container.
 * @property {React.CSSProperties} [styles] - Inline styles to apply to the container.
 * @property {boolean} [collapsible=true] - Whether nodes can be collapsed in the graph view.
 * @property {2 | 3} [numDimensions=3] - Number of dimensions (2D or 3D) for rendering the force graph.
 */
export interface GraphViewProps {
  data: GraphData
  onNodeClick?: (node: GraphData['nodes'][number]) => void
  activeNode?: GraphData['nodes'][number]
  className?: string
  styles?: React.CSSProperties
  collapsible?: boolean
  numDimensions?: 2 | 3
}
