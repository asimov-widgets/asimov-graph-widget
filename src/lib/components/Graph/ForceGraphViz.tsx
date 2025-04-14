import { useState, useMemo, useCallback, useRef } from 'react'
import R3fForceGraph from 'r3f-forcegraph'
import type { GraphData, NodeObject, LinkObject, GraphMethods } from 'r3f-forcegraph'
import { useFrame } from '@react-three/fiber'
import {
  buildNodesById,
  getPrunedTree,
  getNodeColorHex,
  buildNodeThreeObject
} from './utils'

export type ForceGraphVizProps = {
  graphData: GraphData
  activeNode?: GraphData['nodes'][number]
  onClick?: (node: GraphData['nodes'][number]) => void
  rootId?: string | number
}

export const ForceGraphViz = ({
  graphData,
  activeNode,
  onClick,
  rootId: propRootId
}: ForceGraphVizProps) => {
  const fgRef = useRef<GraphMethods<NodeObject, LinkObject> | undefined>(undefined)
  useFrame(() => fgRef.current?.tickFrame())

  const rootId = propRootId || (graphData.nodes[0]?.id ?? '')
  const nodesById = useMemo(() => buildNodesById(graphData, rootId), [graphData, rootId])

  const [prunedTree, setPrunedTree] = useState(() => getPrunedTree(nodesById, rootId))

  const handleNodeClick = useCallback(
    (node: GraphData['nodes'][number]) => {
      node.collapsed = !node.collapsed
      setPrunedTree(getPrunedTree(nodesById, rootId))
      onClick?.(node)
    },
    [nodesById, rootId, onClick],
  )

  const nodeThreeObject = useCallback((node: GraphData['nodes'][number]) => {
    const colorHex = getNodeColorHex(node, activeNode)
    return buildNodeThreeObject(node, colorHex, { fontsize: 40, color: '#ffffff' })
  }, [activeNode])

  return (
    <R3fForceGraph
      ref={fgRef}
      graphData={prunedTree}
      onNodeClick={handleNodeClick}
      nodeThreeObject={nodeThreeObject}
      linkDirectionalParticles={2}
      linkDirectionalParticleWidth={0.8}
      linkDirectionalParticleSpeed={0.005}
      linkDirectionalArrowLength={3.5}
      linkDirectionalArrowRelPos={1}
      linkCurvature={0.25}
    />
  )
}
