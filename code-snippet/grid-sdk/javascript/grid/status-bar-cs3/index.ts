import { Grid, Filter, Selection, Sort, StatusBar } from '@syncfusion/ej2-grids';
import { bookingData } from './datasource';

Grid.Inject(Filter, Selection, Sort, StatusBar);

const statusBarValueFormatter = (params: { value: number }): string =>
  params.value.toLocaleString() + ' K';
const selectionValueFormatter = (params: { value: number }): string =>
  `{${params.value.toLocaleString()}}`;

let isInitial: boolean = true;
const grid = new Grid({
  dataSource: bookingData,
  height: 320,
  allowFiltering: true,
  filterSettings: { type: 'Excel' },
  allowSorting: true,
  clipMode: 'EllipsisWithTooltip',
  allowSelection: true,
  selectionSettings: { mode: 'Row', type: 'Multiple' },
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      {
        key: 'totalRows',
        type: 'TotalRowCount',
        position: 'Right',
        statusPanelParams: { valueFormatter: statusBarValueFormatter }
      },
      {
        key: 'selectedCount',
        type: 'SelectedRowCount',
        position: 'Center',
        statusPanelParams: { valueFormatter: selectionValueFormatter }
      }
    ]
  },
  columns: [
    { type: 'checkBox', width: 50 },
    { field: 'BookingID', headerText: 'Booking ID', width: 120, textAlign: 'Left', isPrimaryKey: true },
    { field: 'CustomerName', headerText: 'Customer Name', width: 160 },
    { field: 'PropertyArea', headerText: 'Property Area', width: 140, clipMode: 'EllipsisWithTooltip' },
    { field: 'BookingDate', headerText: 'Booking Date', width: 140, format: 'yMd', textAlign: 'Right' },
    { field: 'Location', headerText: 'Location', width: 110 },
    { field: 'PaymentAmount', headerText: 'Payment Amount', width: 140, format: 'C2', textAlign: 'Right' },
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
