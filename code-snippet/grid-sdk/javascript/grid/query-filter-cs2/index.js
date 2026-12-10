var Grid = ej.grids.Grid;
ej.grids.Grid.Inject(ej.grids.Toolbar, ej.grids.AdvancedFilter, ej.grids.QueryFilter);

var initialRule = {
    condition: 'and',
    rules: [
        { field: 'Freight', label: 'Freight', type: 'number', operator: 'greaterthan', value: 50 },
        { field: 'ShipCountry', label: 'Ship Country', type: 'string', operator: 'equal', value: 'USA' }
    ]
};

var grid = new Grid({
    dataSource: data,
    height: 350,
    allowFiltering: true,
    allowAdvancedFiltering: true,
    allowQueryFilter: true,
    advancedFilterSettings: {
        queryBuilderSettings: {
            rule: initialRule
        }
    },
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
