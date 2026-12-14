ej.grids.Grid.Inject(ej.grids.Selection, ej.grids.DomVirtualization);

// Generate 100 rows and 42 columns
var wideData = generateEmployees(100);

var grid = new ej.grids.Grid({
    dataSource: wideData,
    enableDomVirtualization: true,
    domVirtualizationSettings: {
        virtualDomType: 'Column',
        columnBuffer: 5
    },
    height: '500px',
    columns: generateColumns(),
    rowHeight: 36
});

grid.appendTo('#Grid');
