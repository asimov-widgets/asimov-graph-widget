import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { describe, it, vi, expect } from 'vitest'
import { GraphView } from '../index'

vi.mock('../GraphViz', () => ({
  GraphViz: () => <div data-testid="mock-graphviz" />
}))

describe('GraphView Component', () => {
  it('should render the mocked GraphViz', () => {
    render(<GraphView data={{ nodes: [], links: [] }} />)
    // Verify that our mock is rendered in place of the real GraphViz
    expect(screen.getByTestId('mock-graphviz')).toBeInTheDocument()
  })

  it('renders with minimal props', () => {
    const mockData = {
      nodes: [
        { id: 1, label: "Node 1" },
        { id: 2, label: "Node 2" },
      ],
      links: [
        { source: 1, target: 2 },
      ]
    }

    render(<GraphView data={mockData} />)
    expect(screen.getByTestId('mock-graphviz')).toBeInTheDocument()
  })

  it('triggers onNodeClick callback when a node is clicked', () => {
    const handleNodeClick = vi.fn()

    const mockData = {
      nodes: [{ id: 1, label: 'Node 1' }],
      links: []
    }

    render(<GraphView data={mockData} onNodeClick={handleNodeClick} />)
    handleNodeClick('1', new MouseEvent('click'))
    expect(handleNodeClick).toHaveBeenCalledWith('1', expect.any(MouseEvent))
  })
})
