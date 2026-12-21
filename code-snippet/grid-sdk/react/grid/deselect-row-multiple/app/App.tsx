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
  const deselectionGroups: number[][] = [
    [1, 3],
    [0, 2],
    [2, 4],
    [0, 5],
    [1, 6],
    [0, 7, 8],
    [1, 9, 10],
    [4, 7, 12],
    [2, 5, 6]
  ];
  return (<div>
    <div style={{ padding: "0px 0px 20px 0px" }}>
      {deselectionGroups.slice(0, 5).map((rowIndexes) =>
        <ButtonComponent className='btn' key={rowIndexes.join('-')} onClick={() => deselectRows(rowIndexes)}>
          Deselect [{rowIndexes.join(', ')}]
        </ButtonComponent>)}
    </div>
    <div style={{ padding: "0px 0px 20px 0px" }}>
      {deselectionGroups.slice(5).map((rowIndexes) =>
        <ButtonComponent className='btn' key={rowIndexes.join('-')} onClick={() => deselectRows(rowIndexes)}>
          Deselect [{rowIndexes.join(', ')}]
        </ButtonComponent>)}
    </div>
    <div style={{ padding: "20px 0px 0px 0px" }}>
      <GridComponent ref={g => { grid = g; }} dataSource={data} selectionSettings={selectionSettings} dataBound={dataBound}>
        <ColumnsDirective>
          <ColumnDirective type="checkbox" width="50" />
          <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign="Right" />
          <ColumnDirective field='CustomerID' headerText='Customer ID' width='120' />
          <ColumnDirective field='ShipCountry' headerText='Ship Country' width='130' />
          <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' />
        </ColumnsDirective>
      </GridComponent>
    </div></div>)
};
export default App;
