import type { GraphData, ForceGraphProps as Graph2dProps } from 'react-force-graph-2d'
import type { ForceGraphProps as Graph3dProps } from 'react-force-graph-3d'

type GraphVariant = 'default' | 'curved' | 'animated' | 'animated-curved' | 'arrow'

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
 * @property {GraphVariant} [variant='default'] - The variant of the graph to render.
 */
export interface GraphViewProps {
  data: GraphData
  onNodeClick?: (node: GraphData['nodes'][number]) => void
  activeNode?: GraphData['nodes'][number]
  rootId?: string | number
  className?: string
  styles?: React.CSSProperties
  collapsible?: boolean
  numDimensions?: 2 | 3
  graphProps?: Graph2dProps | Graph3dProps
  variant?: GraphVariant
  nodeLabelOptions?: NodeLabelOptions
}

export type NodeLabelOptions = {
  fontsize?: number;
  color?: string;
  radius?: number;
  labelProperties?: string[];
}
