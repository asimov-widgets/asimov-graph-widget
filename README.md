# ASIMOV GraphView Widget

[![CI](https://github.com/asimov-protocol/asimov-graph-widget/actions/workflows/ci.yml/badge.svg)](https://github.com/asimov-protocol/asimov-graph-widget/actions/workflows/ci.yml)

The **GraphView** widget is a React component for rendering 3D force-directed graphs using [react-three-fiber](https://github.com/pmndrs/react-three-fiber). It supports optional trackball controls, customized lighting, and camera settings. **Note:** This component is not published on npm yet. It is available via GitHub, so you'll need to install the repository directly.

> **Note:** This package isn’t published to npm. You can install it directly from GitHub.

![Запис екрана 2025-04-03 о 20 00 38 (1)](https://github.com/user-attachments/assets/0437f653-bc48-4f15-ab6d-f9a03e75b800)

## Installation

To install via GitHub, run:

```bash
npm install git+https://github.com/asimov-protocol/asimov-graph-widget.git
```

## Usage

Below is a minimal example showing how to import and use the GraphView component with only the required prop:

```tsx
import React from 'react'
import { GraphView } from 'asimov-graph-widget'

const graphData = {
  nodes: [
    { id: 1, label: "Node 1" },
    { id: 2, label: "Node 2" },
    // ...more nodes
  ],
  links: [
    { source: 1, target: 2 },
    // ...more links
  ]
}

const App = () => {
  return (
    <GraphView
      data={graphData}
    />
  )
}

export default App
```

## Props Table

| Prop                         | Type                                   | Default Value                      | Description                                                                          |
| ---------------------------- | -------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------ |
| **data**                     | `{ nodes: any[]; links: any[] }`         | **Required**                     | Graph data containing nodes and links.                                               |
| **onNodeClick**              | `(node: any) => void`                   | `undefined`                      | Callback when a node is clicked; receives the node data as an argument.              |
| **activeNode**               | `any`                                  | `undefined`                      | A reference to the currently active node (can be used to highlight or track a node).   |
| **className**                | `string`                               | `''`                             | Additional CSS classes to apply to the outer container.                              |
| **styles**                   | `React.CSSProperties`                  | `undefined`                      | Inline styles to apply to the outer container.                                       |
| **canvasCameraControl**      | `CameraProps`                          | `{ position: [0, 0, 180], far: 5000 }` | Configuration for the react-three-fiber camera (e.g., position, FOV).                  |
| **canvasKey**                | `string`                               | `'graph-canvas'`                   | Unique key applied to the Canvas component.                                          |
| **enableTrackball**          | `boolean`                              | `true`                           | Whether to enable the Drei TrackballControls.                                        |
| **ambientLightColor**        | `Color`                                | `0xcccccc`                       | The ambient light color. Can be a hex value or named color.                          |
| **ambientLightIntensity**    | `number`                               | `Math.PI`                        | The brightness factor for the ambient light.                                         |
| **directionalLightIntensity**| `number`                               | `0.6 * Math.PI`                  | The brightness for the directional light.                                            |


## Local Development

If you’d like to work with this repository directly, simply clone it and install its dependencies. Then, you can spin up the development server with the following commands:

```bash
git clone https://github.com/asimov-protocol/asimov-graph-widget.git
cd asimov-graph-widget
nvm use // optional
npm install
npm run dev
```
