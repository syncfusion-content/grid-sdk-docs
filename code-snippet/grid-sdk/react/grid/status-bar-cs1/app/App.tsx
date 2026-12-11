import {
  ColumnDirective,
  ColumnsDirective,
  Filter,
  FilterSettingsModel,
  GridComponent,
  Inject,
  Selection,
  SelectionSettingsModel,
  Sort,
  StatusBar
} from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
  const gridRef = React.useRef<GridComponent | null>(null);
  const isInitial = React.useRef(true);
  const selectionSettings: SelectionSettingsModel = { type: 'Multiple', mode: 'Row' };
  const filterSettings: FilterSettingsModel = {
    type: 'Excel',
    columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
  };
  const onDataBound = () => {
    if (gridRef.current && isInitial.current) {
      gridRef.current.selectRows([0, 2, 5]);
      isInitial.current = false;
    }
  };
  const statusBarSettings = {
    items: [
      { key: 'filteredTotalRows', type: 'TotalAndFilteredRowCount', position: 'Right' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
    ]
  };

  return (
    <div>
      <GridComponent
        ref={gridRef}
        dataSource={data}
        height={320}
        allowFiltering={true}
        filterSettings={filterSettings}
        allowSorting={true}
        dataBound={onDataBound}
        allowSelection={true}
        selectionSettings={selectionSettings}
        enableStatusBar={true}
        statusBarSettings={statusBarSettings}
      >
        <ColumnsDirective>
          <ColumnDirective type='checkbox' width='50' />
          <ColumnDirective field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey={true} />
          <ColumnDirective field='CustomerName' headerText='Customer Name' width='160' />
          <ColumnDirective field='PropertyArea' headerText='Property Area' width='140' clipMode='EllipsisWithTooltip' />
          <ColumnDirective field='BookingDate' headerText='Booking Date' width='140' format='yMd' textAlign='Right' />
          <ColumnDirective field='Location' headerText='Location' width='110' />
          <ColumnDirective field='PaymentAmount' headerText='Payment Amount' width='140' format='C2' textAlign='Right' />
          <ColumnDirective field='PaymentStatus' headerText='Payment Status' width='140' />
        </ColumnsDirective>
        <Inject services={[Filter, Selection, Sort, StatusBar]} />
      </GridComponent>
    </div>
  );
}

export default App;
