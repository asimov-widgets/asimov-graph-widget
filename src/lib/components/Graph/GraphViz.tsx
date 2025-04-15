import { useState, useMemo, useCallback, useRef } from 'react'
import R3fForceGraph from 'r3f-forcegraph'
import type { GraphData, NodeObject, LinkObject, GraphMethods, GraphProps } from 'r3f-forcegraph'
import { useFrame } from '@react-three/fiber'
import {
  buildNodesById,
  getPrunedTree,
  getNodeColorHex,
  buildNodeThreeObject
} from './utils'

export type GraphVizProps = {
  graphData: GraphData
  activeNode?: GraphData['nodes'][number]
  onClick?: (node: GraphData['nodes'][number]) => void
  rootId?: string | number
  collapsible?: boolean
  graphProps?: GraphProps
}

export const GraphViz = ({
  graphData,
  activeNode,
  onClick,
  rootId: propRootId,
  collapsible = true,
  graphProps
}: GraphVizProps) => {
  const fgRef = useRef<GraphMethods<NodeObject, LinkObject> | undefined>(undefined)
  useFrame(() => fgRef.current?.tickFrame())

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

  const [prunedTree, setPrunedTree] = useState(() => getPrunedTree(nodesById, rootId))

    const handleNodeClick = useCallback(
    (node: GraphData['nodes'][number]) => {
      if (collapsible) {
        node.collapsed = !node.collapsed
        setPrunedTree(getPrunedTree(nodesById, rootId))
      }
      onClick?.(node)
    },
    [collapsible, nodesById, rootId, onClick],
  )

    const nodeThreeObject = useCallback((node: GraphData['nodes'][number]) => {
    const colorHex = getNodeColorHex(node, activeNode, collapsible)
    return buildNodeThreeObject(node, colorHex, { fontsize: 40, color: '#ffffff' })
  }, [activeNode, collapsible])

  return (
    <R3fForceGraph
      ref={fgRef}
      graphData={prunedTree}
      onNodeClick={handleNodeClick}
      nodeThreeObject={nodeThreeObject}
      {...graphProps}
      // linkDirectionalParticles={2}
      // linkDirectionalParticleWidth={0.8}
      // linkDirectionalParticleSpeed={0.005}
      // linkDirectionalArrowLength={3.5}
      // linkDirectionalArrowRelPos={1}
      // linkCurvature={0.25}
    />
  )
}
