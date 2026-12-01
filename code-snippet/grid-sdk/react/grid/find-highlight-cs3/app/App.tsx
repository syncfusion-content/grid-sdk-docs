import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { ColumnDirective, ColumnsDirective, GridComponent, Inject, Find } from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
  let grid: GridComponent | null = null;

  const find = () => {
    const searchText = document.querySelector<HTMLInputElement>('#findText')?.value.trim();
    if (grid && searchText) {
      grid.find(searchText);
    }
  };

  const findNext = () => {
    grid?.findNext();
  };

  const findPrevious = () => {
    grid?.findPrevious();
  };

  const clearFind = () => {
    grid?.clearFind();
    const findInput = document.querySelector<HTMLInputElement>('#findText');
    if (findInput) {
      findInput.value = '';
    }
  };

  const handleFindTextChange = () => {
    grid?.clearFind();
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <input
          id="findText"
          type="text"
          className="e-input"
          placeholder="Enter text to find"
          style={{ width: '240px' }}
          onChange={handleFindTextChange}
        />
        <ButtonComponent content="Find" onClick={find} />
        <ButtonComponent content="Next" onClick={findNext} />
        <ButtonComponent content="Previous" onClick={findPrevious} />
        <ButtonComponent content="Clear" onClick={clearFind} />
      </div>
      <GridComponent
        ref={(instance: GridComponent | null) => {
          grid = instance;
        }}
        dataSource={data}
        height={272}
      >
        <ColumnsDirective>
          <ColumnDirective field='OrderID' headerText='Order ID' width='90' textAlign="Right"/>
          <ColumnDirective field='CustomerID' headerText='Customer ID' width='110' textAlign="Left"/>
          <ColumnDirective field='ShipCity' headerText='Ship City' width='120' textAlign="Left"/>
          <ColumnDirective field='ShipCountry' headerText='Ship Country' width='120' textAlign="Left"/>
          <ColumnDirective field='Freight' headerText='Freight' width='90' textAlign="Right" format="C2"/>
        </ColumnsDirective>
        <Inject services={[Find]} />
      </GridComponent>
    </div>
  );
}
export default App;
