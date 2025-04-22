import { GraphView } from '../src/lib/Graph';
// import graphData from '../graphData.json';
import graphData from '../blocksGraphData.json';

// To generate random tree data, uncomment the following function
// and use it to create graphData.

// const genRandomTree = (N = 300, reverse = false) => {
//   return {
//     nodes: [...Array(N).keys()].map((i) => ({ id: i })),
//     links: [...Array(N).keys()]
//       .filter((id) => id)
//       .map((id) => ({
//         [reverse ? 'target' : 'source']: id,
//         [reverse ? 'source' : 'target']: Math.round(Math.random() * (id - 1)),
//       })),
//   };
// };

const App = () => {
  // Uncomment the following line to generate random tree data
  // 10 000 nodes could be rendered in ±10 seconds
  // 15 000 nodes could be rendered in ±20 seconds but it's way too slow and luggy
  // 20 000 nodes crashed the browser
  // const graphData = useMemo(() => genRandomTree(15000, true), []);
  return (
    <GraphView
      data={graphData}
      className='graph-widget'
      collapsible={false}
    />
  )
}

export default App
