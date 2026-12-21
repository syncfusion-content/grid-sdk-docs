import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Selection, Inject, SelectionSettingsModel } from '@syncfusion/ej2-react-grids';
import { data } from './datasource';

function App() {
  const selectionSettings: SelectionSettingsModel = {
    mode: 'Row',
    type: 'Multiple'
  };
  const isRowNonDeselectable = (data: Object) => {
    if ((data as { ShipCountry?: string }).ShipCountry === 'France') {
      return true;
    }
    return false;
  };
  return (
    <div>
      <GridComponent dataSource={data} allowPaging={true} allowSelection={true} isRowNonDeselectable={isRowNonDeselectable} selectionSettings={selectionSettings} height="315">
        <ColumnsDirective>
          <ColumnDirective type="checkbox" width="50"></ColumnDirective>
          <ColumnDirective field="OrderID" headerText="Order ID" isPrimaryKey={true} width="120" textAlign="Right"></ColumnDirective>
          <ColumnDirective field="CustomerID" headerText="Customer ID" width="150" textAlign="Right">
          </ColumnDirective>
          <ColumnDirective field="ShipCountry" headerText="Ship Country" width="150" textAlign="Right">
          </ColumnDirective>
          <ColumnDirective field="Freight" headerText="Freight" format='C2' width="100" textAlign="Right">
          </ColumnDirective>
        </ColumnsDirective>
        <Inject services={[Page, Selection]} />
      </GridComponent>
    </div>
  );
}
export default App;
