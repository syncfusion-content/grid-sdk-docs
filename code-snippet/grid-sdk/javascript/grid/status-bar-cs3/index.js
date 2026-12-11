ej.grids.Grid.Inject(ej.grids.Filter, ej.grids.Selection, ej.grids.Sort, ej.grids.StatusBar);

var statusBarValueFormatter = function (params) {
  return params.value.toLocaleString() + ' K';
};
var selectionValueFormatter = function (params) {
  return '{' + params.value.toLocaleString() + '}';
};

var isInitial = true;
var grid = new ej.grids.Grid({
  dataSource: data,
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
