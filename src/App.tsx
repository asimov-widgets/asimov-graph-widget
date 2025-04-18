import { GraphView } from './lib/components/Graph';
import graphData from '../graphData.json';

const App = () => {
  return (
    <GraphView
      data={graphData}
      className='graph-widget'
      variant='arrow'
    />
  )
}

export default App
