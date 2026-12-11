var Grid = ej.grids.Grid;
ej.grids.Grid.Inject(ej.grids.Toolbar, ej.grids.AdvancedFilter, ej.grids.QueryFilter, ej.grids.Filter);

var grid = new Grid({
    dataSource: ticketData,
    height: 350,
    allowFiltering: true,
    filterSettings: { type:'Excel' },
    allowAdvancedFiltering: true,
    allowQueryFilter: true,
    columns: [
        { field: 'TicketID', headerText: 'Ticket ID', textAlign: 'Right', width: 120, isPrimaryKey: true },
        { field: 'Title', headerText: 'Title', width: 260 },
        { field: 'Assignee', headerText: 'Assignee', width: 150 },
        { field: 'Priority', headerText: 'Priority', width: 130 },
        { field: 'Status', headerText: 'Status', width: 130 },
        { field: 'EstimatedHours', headerText: 'Estimated Hours', textAlign: 'Right', width: 150 },
        { field: 'DueDate', headerText: 'Due Date', format: 'yMd', textAlign: 'Right', width: 140 }
    ]
});
grid.appendTo('#Grid');

document.getElementById('applyQuery').addEventListener('click', function () {
    grid.applyQueryFilter('[Priority] = "High" AND [Status] != "Done"');
});

document.getElementById('getQuery').addEventListener('click', function () {
    var query = grid.getQueryFilter();
    document.getElementById('queryResult').textContent = 'Active query: ' + (query || 'No query applied');
});

document.getElementById('openDialog').addEventListener('click', function () {
    grid.openAdvancedFilterDialog();
});
