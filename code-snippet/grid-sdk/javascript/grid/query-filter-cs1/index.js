var Grid = ej.grids.Grid;
ej.grids.Grid.Inject(ej.grids.Toolbar, ej.grids.AdvancedFilter, ej.grids.QueryFilter);

var grid = new Grid({
    dataSource: data,
    height: 350,
    allowFiltering: true,
    allowAdvancedFiltering: true,
    allowQueryFilter: true,
    columns: [
        { field: 'OrderID', headerText: 'Order ID', textAlign: 'Right', width: 120, isPrimaryKey: true },
        { field: 'CustomerID', headerText: 'Customer ID', width: 140 },
        { field: 'ShipCountry', headerText: 'Ship Country', width: 150 },
        { field: 'ShipCity', headerText: 'Ship City', width: 150 },
        { field: 'Freight', headerText: 'Freight', format: 'C2', textAlign: 'Right', width: 120 },
        { field: 'OrderDate', headerText: 'Order Date', format: 'yMd', textAlign: 'Right', width: 140 }
    ]
});
grid.appendTo('#Grid');
