ej.grids.Grid.Inject(ej.grids.Selection, ej.grids.DomVirtualization);

// Generate 1,000 rows and 60 columns
var wideData = generateWideData(1000);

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
