import { GraphView } from '../src/lib/Graph';
import graphData from '../graphData.json';

const App = () => {
  return (
    <GraphView
      data={graphData}
      className='graph-widget'
    />
  )
}

export default App
