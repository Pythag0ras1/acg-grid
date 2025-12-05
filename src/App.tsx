import { useState } from 'react';
import type { GridItem } from './types';
import { Grid } from '@mui/material';
import Item from './item';

function App() {
  const [title, setTitle] = useState('动画生涯喜好表');
  const [gridItems, setGridItems] = useState<GridItem[]>([]);
  const [rowLength, setRowLength] = useState(3);
  const [columnLength, setColumnLength] = useState(5);

  const renderGridItems = () => {
    const rows = [];
    for (let i = 0; i < rowLength; i++) {
      const cols = [];
      for (let j = 0; j < columnLength; j++) {
        cols.push(<Item key={`${i}-${j}`} {...(gridItems[i * columnLength + j] || {})} />);
      }
      rows.push(
        <div key={i} className='grid-row'>
          {cols}
        </div>
      );
    }
    return rows;
  };

  return (
    <div>
      <div>
        <div></div>
      </div>
      <h1>{title}</h1>
      <div> {renderGridItems()}</div>

      <div></div>
    </div>
  );
}

export default App;
