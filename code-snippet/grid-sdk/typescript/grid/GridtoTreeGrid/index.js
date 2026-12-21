ej.grids.Grid.Inject(ej.grids.Page);
ej.treegrid.TreeGrid.Inject(ej.treegrid.Page);

var gridContainer = document.getElementById('data-grid');
var treeGridContainer = document.getElementById('tree-grid');
var switchElement = document.getElementById('view-switch');

if (!gridContainer || !treeGridContainer || !switchElement) {
    throw new Error('The grid, tree grid, or view switch element is missing.');
}

function flattenTasks(tasks) {
    var flattened = [];

    tasks.forEach(function (task) {
        flattened.push(task);
        if (task.subtasks) {
            flattened = flattened.concat(flattenTasks(task.subtasks));
        }
    });

    return flattened;
}

var grid = new ej.grids.Grid({
    dataSource: flattenTasks(sampleData),
    height: 300,
    allowPaging: true,
    allowFiltering: false,
    allowSorting: false,
    pageSettings: { pageSize: 10 },
    columns: [
        { field: 'taskID', headerText: 'Task ID', width: 100 },
        { field: 'taskName', headerText: 'Task Name', width: 230 },
        { field: 'startDate', headerText: 'Start Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'endDate', headerText: 'End Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 100 },
        { field: 'progress', headerText: 'Progress', width: 110 },
        { field: 'priority', headerText: 'Priority', width: 120 },
        { field: 'approved', headerText: 'Approved', displayAsCheckBox: true, textAlign: 'Center', width: 110 },
        { field: 'designation', headerText: 'Designation', width: 200 }
    ]
});
grid.appendTo(gridContainer);

var treeGrid = new ej.treegrid.TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 0,
    height: 300,
    allowPaging: true,
    allowFiltering: false,
    allowSorting: false,
    pageSettings: { pageSize: 10 },
    columns: [
        { field: 'taskName', headerText: 'Task Name', width: 230 },
        { field: 'taskID', headerText: 'Task ID', width: 100 },
        { field: 'startDate', headerText: 'Start Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'endDate', headerText: 'End Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 100 },
        { field: 'progress', headerText: 'Progress', width: 110 },
        { field: 'priority', headerText: 'Priority', width: 120 },
        { field: 'approved', headerText: 'Approved', displayAsCheckBox: true, textAlign: 'Center', width: 110 },
        { field: 'designation', headerText: 'Designation', width: 200 }
    ]
});
treeGrid.appendTo(treeGridContainer);

var viewSwitch = new ej.buttons.Switch({
    checked: false,
    change: function (args) {
        gridContainer.hidden = args.checked;
        treeGridContainer.hidden = !args.checked;

        if (args.checked) {
            treeGrid.refresh();
        } else {
            grid.refresh();
        }
    }
});
viewSwitch.appendTo(switchElement);
