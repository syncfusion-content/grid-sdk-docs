ej.grids.Grid.Inject(ej.grids.Filter, ej.grids.Selection, ej.grids.Sort, ej.grids.StatusBar);

var isInitial = true;
var grid = new ej.grids.Grid({
  dataSource: data,
  height: 320,
  allowFiltering: true,
  clipMode: 'EllipsisWithTooltip',
  filterSettings: {
    type: 'Excel',
    columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
  },
  allowSorting: true,
  allowSelection: true,
  selectionSettings: { mode: 'Row', type: 'Multiple' },
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      { key: 'filteredTotalRows', type: 'TotalAndFilteredRowCount', position: 'Right' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
    ]
  },
  columns: [
    { type: 'checkbox', width: 50 },
    { field: 'BookingID', headerText: 'Booking ID', width: 120, textAlign: 'Left', isPrimaryKey: true },
    { field: 'CustomerName', headerText: 'Customer Name', width: 160 },
    { field: 'PropertyArea', headerText: 'Property Area', width: 140, clipMode: 'EllipsisWithTooltip' },
    { field: 'BookingDate', headerText: 'Booking Date', width: 140, format: 'yMd', textAlign: 'Right' },
    { field: 'Location', headerText: 'Location', width: 110 },
    { field: 'PaymentAmount', headerText: 'Payment Amount', width: 140, format: 'C2', textAlign: 'Right' },
    { field: 'PaymentStatus', headerText: 'Payment Status', width: 140 }
  ],
  dataBound: function () {
    if (isInitial) {
      grid.selectRows([0, 2, 5]);
      isInitial = false;
    }
  }
});

grid.appendTo('#Grid');
