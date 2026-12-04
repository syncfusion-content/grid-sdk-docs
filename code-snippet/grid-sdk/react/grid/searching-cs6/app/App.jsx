import { ColumnDirective, ColumnsDirective, GridComponent } from '@syncfusion/ej2-react-grids';
import { Inject, Toolbar } from '@syncfusion/ej2-react-grids';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import React, { useRef } from 'react';
import { data } from './datasource';

function App() {
  const gridRef = useRef(null);

  const searchModes = [
    { text: 'Default', value: 'Default' },
    { text: 'Immediate', value: 'Immediate' }
  ];

  const handleSearchModeChange = (args) => {
    const grid = gridRef.current;
    if (!grid) {
      return;
    }

    grid.searchSettings = {
      mode: args.value,
      immediateModeDelay: args.value === 'Immediate' ? 1500 : 0
    };

    grid.dataBind();
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '12px'
        }}
      >
        <label htmlFor="searchMode">Search Mode</label>
        <DropDownListComponent
          id="searchMode"
          dataSource={searchModes}
          fields={{ text: 'text', value: 'value' }}
          value="Default"
          change={handleSearchModeChange}
          width="140px"
        />
      </div>

      <GridComponent
        ref={gridRef}
        dataSource={data}
        height={280}
        searchSettings={{ mode: 'Default' }}
        toolbar={['Search']}
      >
        <ColumnsDirective>
          <ColumnDirective field="OrderID" headerText="Order ID" width="100" textAlign="Right" />
          <ColumnDirective field="CustomerID" headerText="Customer ID" width="100" />
          <ColumnDirective field="Freight" headerText="Freight" width="100" textAlign="Right" />
          <ColumnDirective field="ShipCountry" headerText="Ship Country" width="100" />
        </ColumnsDirective>
        <Inject services={[Toolbar]} />
      </GridComponent>
    </div>
  );
}

export default App;