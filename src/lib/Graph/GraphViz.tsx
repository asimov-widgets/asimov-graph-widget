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
import type { GraphViewProps } from './types';

/**
 * Renders either a 2D or 3D force graph from react-force-graph
 * with collapsible logic, active node coloring, and optional custom 3D objects.
 */
export const GraphViz = ({
  data,
  onNodeClick,
  activeNode,
  rootId: propRootId,
  collapsible = true,
  numDimensions = 3,
  graphProps,
  variant = 'default',
  nodeLabelOptions
}: GraphViewProps) => {
  const rootId = propRootId || (data.nodes[0]?.id ?? '')

  const nodesById = useMemo(() => {
    const map = buildNodesById(data, rootId)
    if (!collapsible) {
      Object.values(map).forEach((node) => {
        node.collapsed = false
      })
    }
    return map
  }, [data, rootId, collapsible])

  const [prunedData, setPrunedData] = useState(() =>
    collapsible ? getPrunedTree(nodesById, rootId) : data
  )

  const handleNodeClick = useCallback(
    (node: GraphViewProps['data']['nodes'][number]) => {
      if (collapsible && node) {
        node.collapsed = !node.collapsed
        setPrunedData(getPrunedTree(nodesById, rootId))
      }
      onNodeClick?.(node)
    },
    [collapsible, onNodeClick, nodesById, rootId]
  )

  const nodeCanvasObject = useCallback(
    (node: GraphViewProps['data']['nodes'][number], ctx: CanvasRenderingContext2D, globalScale: number) => {
      const colorHex = getNodeColorHex(node, activeNode, collapsible)
      drawNodeWithLabel2D(node, ctx, globalScale, colorHex)
    }, [activeNode, collapsible])

  const nodeThreeObject3D = useCallback(
    (node: GraphViewProps['data']['nodes'][number]) => {
      const colorHex = getNodeColorHex(node, activeNode, collapsible)
      return buildNodeThreeObject(node, colorHex, nodeLabelOptions)
    },
    [activeNode, collapsible, nodeLabelOptions]
  )

  const getGraphVariantProps = useCallback(() => {
    switch (variant) {
      case 'curved':
        return {
          linkCurvature: 0.25,
          dagLevelDistance: 200
        }
      case 'animated':
        return {
          linkDirectionalParticles: 2,
          linkDirectionalParticleSpeed: 0.0025,
          linkDirectionalParticleWidth: 0.5
        }
      case 'animated-curved':
        return {
          linkCurvature: 0.25,
          linkDirectionalParticles: 2,
          linkDirectionalParticleSpeed: 0.0025,
          linkDirectionalParticleWidth: 0.5
        }
      case 'arrow':
        return {
          linkDirectionalArrowLength: 1.5,
          linkDirectionalArrowColor: '#ffffff',
          linkDirectionalArrowRelPos: 1,
        }
      default:
        return {}
    }
  }, [variant])
  const graphVariantProps = useMemo(() => getGraphVariantProps(), [getGraphVariantProps])

  // Conditionally render the 2D or 3D force graph
  return numDimensions === 2 ? (
    <ForceGraph2D
      graphData={prunedData}
      onNodeClick={handleNodeClick}
      nodeCanvasObject={nodeCanvasObject}
      linkColor={() => '#f6f6f6'}
      {...graphProps as Graph2dProps}
      {...graphVariantProps}
    />
  ) : (
    <ForceGraph3D
      graphData={prunedData}
      onNodeClick={handleNodeClick}
      nodeThreeObject={nodeThreeObject3D}
      backgroundColor='#05122e'
      {...graphProps as Graph3dProps}
      {...graphVariantProps}
    />
  )
}
