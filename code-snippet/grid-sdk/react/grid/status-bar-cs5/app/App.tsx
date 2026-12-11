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
import { bookingRecords } from './datasource';

function App() {
  const gridRef = React.useRef<GridComponent | null>(null);
  const isInitial = React.useRef(true);
  const selectionSettings: SelectionSettingsModel = { type: 'Multiple', mode: 'Row' };
  const filterSettings: FilterSettingsModel = {
    type: 'Excel',
    columns: [{ field: 'RoomType', operator: 'equal', value: 'Suite' }]
  };
  const onDataBound = () => {
    if (gridRef.current && isInitial.current) {
      gridRef.current.selectRows([0, 2, 5]);
      isInitial.current = false;
    }
  };
  const statusBarSettings = {
    items: [
      { key: 'totalRows', type: 'TotalRowCount', position: 'Left' },
      { key: 'filteredRows', type: 'FilteredRowCount', position: 'Center' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
    ]
  };

  return (
    <div>
      <GridComponent
        ref={gridRef}
        dataSource={bookingRecords}
        height={320}
        allowFiltering={true}
        filterSettings={filterSettings}
        allowSorting={true}
        allowSelection={true}
        selectionSettings={selectionSettings}
        dataBound={onDataBound}
        enableStatusBar={true}
        statusBarSettings={statusBarSettings}
      >
        <ColumnsDirective>
          <ColumnDirective type='checkbox' width='50' />
          <ColumnDirective field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey={true} />
          <ColumnDirective field='GuestName' headerText='Name' width='130' />
          <ColumnDirective field='CheckInDate' headerText='Check In' width='130' format='yMd' textAlign='Right' />
          <ColumnDirective field='CheckOutDate' headerText='Check Out' width='140' format='yMd' textAlign='Right' />
          <ColumnDirective field='RoomType' headerText='Room Type' width='130' />
          <ColumnDirective field='PaymentStatus' headerText='Payment Status' width='140' />
        </ColumnsDirective>
        <Inject services={[Filter, Selection, Sort, StatusBar]} />
      </GridComponent>
    </div>
  );
}

export default App;
