import { ColumnDirective, ColumnsDirective, GridComponent, Inject } from '@syncfusion/ej2-react-grids';
import { DomVirtualization } from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { bothData, columnDefinitions } from './datasource';

function App() {
  return (
    <GridComponent
      dataSource={bothData}
      enableDomVirtualization={true}
      height={500}
      domVirtualizationSettings={{
        virtualDomType: 'Both',
        rowBuffer: 5,
        columnBuffer: 5
      }}
    >
      <Inject services={[DomVirtualization]} />
      <ColumnsDirective>
        {columnDefinitions.map((column) => (
          <ColumnDirective key={column.field} {...column} />
        ))}
      </ColumnsDirective>
    </GridComponent>
  );
}

export default App;
