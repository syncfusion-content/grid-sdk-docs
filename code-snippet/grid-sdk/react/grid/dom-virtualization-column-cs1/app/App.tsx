import { ColumnDirective, ColumnsDirective, GridComponent, Inject } from '@syncfusion/ej2-react-grids';
import { DomVirtualization } from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { columnData, columnDefinitions } from './datasource';

function App() {
  return (
    <GridComponent
      dataSource={columnData}
      enableDomVirtualization={true}
      height={500}
      domVirtualizationSettings={{
        virtualDomType: 'Column',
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
