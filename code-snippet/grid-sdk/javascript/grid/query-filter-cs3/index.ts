import { Grid, Toolbar, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-grids';
import { data } from './datasource.ts';
Grid.Inject(Toolbar, AdvancedFilter, QueryFilter);

let grid: Grid = new Grid({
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

document.getElementById('applyQuery').addEventListener('click', () => {
    grid.applyQueryFilter('[Freight] > 50 AND [ShipCountry] = "USA"');
});

document.getElementById('getQuery').addEventListener('click', () => {
    const query: string = grid.getQueryFilter();
    document.getElementById('queryResult').textContent = 'Active query: ' + (query || 'No query applied');
});

document.getElementById('openDialog').addEventListener('click', () => {
    grid.openAdvancedFilterDialog();
});
