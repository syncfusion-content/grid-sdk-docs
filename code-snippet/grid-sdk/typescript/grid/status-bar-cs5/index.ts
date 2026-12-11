import { Grid, Filter, Selection, Sort, StatusBar } from '@syncfusion/ej2-grids';
import { bookingRecords } from './datasource.ts';

Grid.Inject(Filter, Selection, Sort, StatusBar);

let isInitial: boolean = true;
const grid = new Grid({
  dataSource: bookingRecords,
  height: 320,
  allowFiltering: true,
  clipMode: 'EllipsisWithTooltip',
  filterSettings: {
    type: 'Excel',
    columns: [{ field: 'RoomType', operator: 'equal', value: 'Suite' }]
  },
  allowSorting: true,
  allowSelection: true,
  selectionSettings: { mode: 'Row', type: 'Multiple' },
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      { key: 'totalRows', type: 'TotalRowCount', position: 'Left' },
      { key: 'filteredRows', type: 'FilteredRowCount', position: 'Center' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
    ]
  },
  columns: [
    { type: 'checkBox', width: 50 },
    { field: 'BookingID', headerText: 'Booking ID', width: 120, textAlign: 'Left', isPrimaryKey: true },
    { field: 'GuestName', headerText: 'Name', width: 130 },
    { field: 'CheckInDate', headerText: 'Check In', width: 130, format: 'yMd', type: 'date', textAlign: 'Right' },
    { field: 'CheckOutDate', headerText: 'Check Out', width: 140, format: 'yMd', type: 'date', textAlign: 'Right' },
    { field: 'RoomType', headerText: 'Room Type', width: 130 },
    { field: 'PaymentStatus', headerText: 'Payment Status', width: 140 }
  ],
  dataBound: () => {
    if (isInitial) {
      grid.selectRows([0, 2, 5]);
      isInitial = false;
    }
  }
});

grid.appendTo('#Grid');
