import * as THREE from 'three'
import type { GraphViewProps, NodeLabelOptions } from './types';

/**
 * Builds a lookup map for graph nodes keyed by ID.
 * Initializes collapsed state for all nodes except the root, and creates an empty childLinks array.
 */
export function buildNodesById(
  graphData: GraphViewProps['data'],
  rootId: string | number
): Record<string, GraphViewProps['data']['nodes'][number]> {
  const map = Object.fromEntries(graphData.nodes.map((n) => [n.id, n]))
  graphData.nodes.forEach((n) => {
    n.collapsed = n.id !== rootId
    n.childLinks = []
  })
  graphData.links.forEach((link) => {
    const sourceId = String(link.source)
    if (map[sourceId]) {
      map[sourceId].childLinks.push(link)
    }
  })
  return map
}

/**
 * Recursively gathers visible nodes and links based on collapsed state.
 */
export function getPrunedTree(
  nodesById: Record<string, GraphViewProps['data']['nodes'][number]>,
  rootId: string | number
): GraphViewProps['data'] {
  const visibleNodes: GraphViewProps['data']['nodes'][number][] = [];
  const visibleLinks: GraphViewProps['data']['links'][number][] = [];

  (function traverseTree(node = nodesById[rootId]) {
    if (!node) return
    visibleNodes.push(node);
    if (node.collapsed) return
    visibleLinks.push(...node.childLinks);
    node.childLinks
        .map((l: GraphViewProps['data']['links'][number]) => {
          if (typeof l.target === 'object') {
            return l.target;
          } else if (l.target !== undefined) {
            return nodesById[l.target];
          }
          return undefined;
        })
        .filter(Boolean)
        .forEach(traverseTree)
  })()

  return { nodes: visibleNodes, links: visibleLinks }
}

/**
 * Returns a node color as a **CSS** hex string depending on whether it’s active,
 * collapsed, has children, or if the graph is configured as collapsible. You can
 * also override any default colors by providing a colorOptions object.
 */
export function getNodeColorHex(
  node: GraphViewProps['data']['nodes'][number],
  activeNode?: GraphViewProps['data']['nodes'][number],
  collapsible: boolean = true,
  colorOptions?: Partial<{
    activeColor: string
    leafColor: string
    collapsedColor: string
    expandedColor: string
    noCollapseColor: string
  }>
): string {
  const {
    activeColor = '#9ae600',
    leafColor = '#555555',
    collapsedColor = '#f37021',
    expandedColor = '#b5bed1',
    noCollapseColor = '#a2d5ff',
  } = colorOptions || {}

  if (activeNode && node.id === activeNode.id) {
    return activeColor
  }
  if (!node.childLinks?.length) {
    return leafColor
  }
  if (!collapsible) {
    return noCollapseColor
  }
  return node.collapsed ? collapsedColor : expandedColor
}

/**
 * Creates a THREE.Sprite that displays a given text.
 *
 * This utility function renders the specified text onto an HTML canvas and creates a texture from it.
 * The texture is then used to create a Sprite Material and thus a THREE.Sprite, allowing you to display text
 * dynamically in your THREE.js scenes.
 *
 * @param {string} text - The text to be rendered on the sprite.
 * @param {Object} [opts] - Options for controlling the appearance.
 * @param {number} [opts.fontsize=24] - The font size used when drawing the text.
 * @param {string} [opts.color='#ffffff'] - The CSS color value used for the text.
 * @returns {(THREE.Sprite | null)} A THREE.Sprite with the rendered text, or null if the canvas context is unavailable.
 *
 * @example
 * const sprite = createTextSprite("Hello World", { fontsize: 30, color: "#ff0000" });
 * if (sprite) {
 *   scene.add(sprite);
 * }
 */
export function createTextSprite(
  text: string,
  opts: { fontsize?: number; color?: string } = {},
): THREE.Sprite | null {
  const { fontsize = 24, color = '#ffffff' } = opts
  const fontface = 'Arial'

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.font = `${fontsize}px ${fontface}`
  const textWidth = ctx.measureText(text).width
  canvas.width = textWidth
  canvas.height = fontsize * 1.4

  const ctx2 = canvas.getContext('2d')
  if (!ctx2) return null
  ctx2.font = `${fontsize}px ${fontface}`
  ctx2.fillStyle = color
  ctx2.fillText(text, 0, fontsize)

  const texture = new THREE.CanvasTexture(canvas)
  const spriteMaterial = new THREE.SpriteMaterial({ map: texture })
  const sprite = new THREE.Sprite(spriteMaterial)
  sprite.scale.set(canvas.width / 15, canvas.height / 15, 1)
  return sprite
}

/**
 * Determines the best text to display for a node based on available properties.
 * Checks common label property names in priority order.
 *
 * @param node The node object
 * @param options Configuration options
 * @returns The text to display for the node
 */
export function getNodeLabelText(
  node: GraphViewProps['data']['nodes'][number],
  options?: {
    properties?: string[];  // Properties to check in priority order
    fallback?: string;      // Text to use if no properties are found
    formatter?: (node: GraphViewProps['data']['nodes'][number]) => string; // Custom formatter function
  }
): string {
  if (options?.formatter) {
    return options.formatter(node);
  }

  // List of property names to check in priority order for generating the node label text.
  // Expected values: an array of strings representing property names. Defaults to common label-related properties.
  // The order of properties in this list determines their priority.
  const propertiesToCheck = options?.properties || ['label', 'name', 'title', 'text', 'description', 'id'];
  const fallback = options?.fallback || '';

  for (const prop of propertiesToCheck) {
    if (Object.prototype.hasOwnProperty.call(node, prop) && node[prop] !== undefined && node[prop] !== null) {
      return String(node[prop]);
    }
  }

  return fallback;
}

/**
 * Builds a Three.js Group containing a colored sphere and optional label sprite for the node.
 */
export function buildNodeThreeObject(
  node: GraphViewProps['data']['nodes'][number],
  colorHex: number | string,
  labelOpts: NodeLabelOptions = { fontsize: 40, color: '#ffffff', radius: 2.5 },
): THREE.Group {
  const { fontsize = 40, color = '#ffffff', radius = 2.5, labelProperties } = labelOpts
  const group = new THREE.Group()

  const geometry = new THREE.SphereGeometry(radius, 16, 16)
  const material = new THREE.MeshStandardMaterial({ color: colorHex })
  const sphere = new THREE.Mesh(geometry, material)
  group.add(sphere)

  const labelText = getNodeLabelText(node, { properties: labelProperties });
  const labelSprite = createTextSprite(labelText, { fontsize, color })
  if (labelSprite) {
    labelSprite.position.set(0, -radius * 2.2, 0)
    group.add(labelSprite)
  }
  return group
}

/**
 * Draws a node with a circle and a label on a 2D canvas context.
 * @param node The node object from react-force-graph
 * @param ctx The 2D rendering context
 * @param globalScale The current global scale factor for the canvas
 */
export function drawNodeWithLabel2D(
  node: GraphViewProps['data']['nodes'][number],
  ctx: CanvasRenderingContext2D,
  globalScale: number,
  colorHex: string,
  labelProperties?: string[]
): void {
  // Draw a circle
  const radius = 6
  ctx.beginPath()
  ctx.arc(node.x || 0, node.y || 0, radius, 0, 2 * Math.PI, false)
  ctx.fillStyle = colorHex
  ctx.fill()

  // Draw text label
  const labelText = getNodeLabelText(node, { properties: labelProperties });
  const fontSize = 12 / globalScale
  ctx.font = `${fontSize}px Sans-Serif`
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(labelText, node.x || 0, (node.y || 0) - radius * 1.5)
}
