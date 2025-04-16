import { useState, useMemo, useCallback } from 'react'
import ForceGraph2D, { type ForceGraphProps as Graph2dProps } from 'react-force-graph-2d'
import ForceGraph3D, { type ForceGraphProps as Graph3dProps } from 'react-force-graph-3d'
import {
  buildNodesById,
  getPrunedTree,
  getNodeColorHex,
  buildNodeThreeObject,
  drawNodeWithLabel2D
} from './utils'
import type { GraphVizProps } from './types';

/**
 * Renders either a 2D or 3D force graph from react-force-graph
 * with collapsible logic, active node coloring, and optional custom 3D objects.
 */
export const GraphViz = ({
  graphData,
  onClick,
  activeNode,
  rootId: propRootId,
  collapsible = true,
  numDimensions = 3,
  graphProps = {},
}: GraphVizProps) => {
  const rootId = propRootId || (graphData.nodes[0]?.id ?? '')

  const nodesById = useMemo(() => {
    const map = buildNodesById(graphData, rootId)
    if (!collapsible) {
      Object.values(map).forEach((node) => {
        node.collapsed = false
      })
    }
    return map
  }, [graphData, rootId, collapsible])

  const [prunedData, setPrunedData] = useState(() =>
    getPrunedTree(nodesById, rootId)
  )

  const handleNodeClick = useCallback(
    (node: GraphVizProps['graphData']['nodes'][number]) => {
      if (collapsible && node) {
        node.collapsed = !node.collapsed
        setPrunedData(getPrunedTree(nodesById, rootId))
      }
      onClick?.(node)
    },
    [collapsible, onClick, nodesById, rootId]
  )

  const nodeCanvasObject = useCallback(
    (node: GraphVizProps['graphData']['nodes'][number], ctx: CanvasRenderingContext2D, globalScale: number) => {
      const colorHex = getNodeColorHex(node, activeNode, collapsible)
      drawNodeWithLabel2D(node, ctx, globalScale, colorHex)
    }, [activeNode, collapsible])

  const nodeThreeObject3D = useCallback(
    (node: GraphVizProps['graphData']['nodes'][number]) => {
      const colorHex = getNodeColorHex(node, activeNode, collapsible)
      return buildNodeThreeObject(node, colorHex, { fontsize: 40, color: '#ffffff' })
    },
    [activeNode, collapsible]
  )

  // Conditionally render the 2D or 3D force graph
  return numDimensions === 2 ? (
    <ForceGraph2D
      graphData={prunedData}
      onNodeClick={handleNodeClick}
      nodeCanvasObject={nodeCanvasObject}
      linkColor={() => '#f6f6f6'}
      {...graphProps as Graph2dProps}
    />
  ) : (
    <ForceGraph3D
      graphData={prunedData}
      onNodeClick={handleNodeClick}
      nodeThreeObject={nodeThreeObject3D}
      backgroundColor='#05122e'
      {...graphProps as Graph3dProps}
    />
  )
}
