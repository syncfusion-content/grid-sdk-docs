import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { ColumnDirective, ColumnsDirective, GridComponent, SelectionSettingsModel } from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
  let grid: GridComponent | null = null;
  let initialSelectionSet = false;
  const selectionSettings: SelectionSettingsModel = { mode: 'Row', type: 'Multiple', checkboxOnly: true };
  const dataBound = () => {
    if (!initialSelectionSet && grid) {
      initialSelectionSet = true;
      grid.selectRows(data.map((_, index) => index));
    }
  };
  const deselectRows = (rowIndexes: number[]) => {
    if (grid) {
      grid.selectionModule.deselectRows(rowIndexes);
    }
  }
  return (<div>
    <div style={{ padding: "0px 0px 20px 0px" }}>
      <ButtonComponent className='btn' onClick={() => deselectRows([1, 3])}>Deselect [1, 3]</ButtonComponent>
      <ButtonComponent className='btn' onClick={() => deselectRows([0, 2])}>Deselect [0, 2]</ButtonComponent>
      <ButtonComponent className='btn' onClick={() => deselectRows([2, 4])}>Deselect [2, 4]</ButtonComponent>
      <ButtonComponent className='btn' onClick={() => deselectRows([0, 5])}>Deselect [0, 5]</ButtonComponent>
      <ButtonComponent className='btn' onClick={() => deselectRows([1, 6])}>Deselect [1, 6]</ButtonComponent>
    </div>
    <div style={{ padding: "0px 0px 20px 0px" }}>
      <ButtonComponent className='btn' onClick={() => deselectRows([0, 7, 8])}>Deselect [0, 7, 8]</ButtonComponent>
      <ButtonComponent className='btn' onClick={() => deselectRows([1, 9, 10])}>Deselect [1, 9, 10]</ButtonComponent>
      <ButtonComponent className='btn' onClick={() => deselectRows([4, 7, 12])}>Deselect [4, 7, 12]</ButtonComponent>
      <ButtonComponent className='btn' onClick={() => deselectRows([2, 5, 6])}>Deselect [2, 5, 6]</ButtonComponent>
    </div>
    <div style={{ padding: "20px 0px 0px 0px" }}>
      <GridComponent ref={g => { grid = g; }} dataSource={data} selectionSettings={selectionSettings} dataBound={dataBound}>
        <ColumnsDirective>
          <ColumnDirective type="checkbox" width="50" />
          <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign="Right" />
          <ColumnDirective field='CustomerID' headerText='Customer ID' width='150' />
          <ColumnDirective field='ShipCountry' headerText='Ship Country' width='100' />
          <ColumnDirective field='Freight' headerText='Freight' width='150' format='C2' textAlign="Right" />
        </ColumnsDirective>
      </GridComponent>
    </div></div>)
};
export default App;
