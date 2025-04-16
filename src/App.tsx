import { GraphView } from './lib/components/Graph';
import graphData from '../graphData.json';

const App = () => {
  return (
    <GraphView
      data={graphData}
      className='graph-widget'
      numDimensions={2}
    />
  )
}

export default App
