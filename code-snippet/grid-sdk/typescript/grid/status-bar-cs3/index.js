ej.grids.Grid.Inject(ej.grids.Filter, ej.grids.Selection, ej.grids.Sort, ej.grids.StatusBar);

var grid = new ej.grids.Grid({
  dataSource: data,
  height: 320,
  allowFiltering: true,
  filterSettings: { type: 'Excel' },
  allowSorting: true,
  allowSelection: true,
  selectionSettings: { mode: 'Row', type: 'Multiple' },
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      {
        key: 'totalRows',
        type: 'TotalRowCount',
        position: 'Left',
        statusPanelParams: {
          valueFormatter: function (params) {
            return params.value.toLocaleString() + ' K';
          }
        }
      },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Center' }
    ]
  },
  columns: [
    { field: 'BookingID', headerText: 'Booking ID', width: 120, textAlign: 'Left', isPrimaryKey: true },
    { field: 'CustomerName', headerText: 'Customer Name', width: 160 },
    { field: 'PropertyArea', headerText: 'Property Area', width: 140 },
    { field: 'BookingDate', headerText: 'Booking Date', width: 140, format: 'yMd', textAlign: 'Right' },
    { field: 'Location', headerText: 'Location', width: 140 },
    { field: 'PaymentAmount', headerText: 'Payment Amount', width: 140, format: 'C2', textAlign: 'Right' },
    { field: 'PaymentStatus', headerText: 'Payment Status', width: 140 }
  ]
});

grid.appendTo('#Grid');
