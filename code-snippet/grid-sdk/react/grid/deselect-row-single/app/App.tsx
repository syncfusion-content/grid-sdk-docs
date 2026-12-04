import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { ColumnDirective, ColumnsDirective, GridComponent, SelectionSettingsModel } from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
  let grid: GridComponent | null = null;
  let rowIndexInput: HTMLInputElement | null = null;
  let initialSelectionSet = false;
  const selectionSettings: SelectionSettingsModel = { mode: 'Row', type: 'Multiple', checkboxOnly: true };
  const dataBound = () => {
    if (!initialSelectionSet && grid) {
      initialSelectionSet = true;
      grid.selectRows(data.map((_, index) => index));
    }
  };
  const deselectRow = () => {
    if (!grid || !rowIndexInput || rowIndexInput.value.trim() === '') {
      return;
    }
    const rowIndex = Number(rowIndexInput.value);
    if (Number.isInteger(rowIndex) && rowIndex >= 0 && rowIndex < data.length) {
      grid.selectionModule.deselectRow(rowIndex);
    }
  }
  return (<div>
    <div style={{ padding: "20px 0px 0px 0px" }}>
      <label htmlFor="rowIndex">Enter the row index: </label>
      <input id="rowIndex" ref={input => { rowIndexInput = input; }} type="number" min="0" defaultValue="0" />
      <ButtonComponent className='btn' onClick={deselectRow}>Deselect Row</ButtonComponent>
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
