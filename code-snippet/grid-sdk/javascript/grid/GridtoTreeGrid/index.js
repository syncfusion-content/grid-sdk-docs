function flattenTasks(tasks) {
    var flattened = [];
    tasks.forEach(function (task) {
        flattened.push(task);
        if (task.subtasks) { flattened = flattened.concat(flattenTasks(task.subtasks)); }
    });
    return flattened;
}

var taskColumns = [
    { field: 'taskID', headerText: 'Task ID', width: 100 },
    { field: 'taskName', headerText: 'Task Name', width: 230 },
    { field: 'startDate', headerText: 'Start Date', type: 'date', format: 'yMd', width: 130 },
    { field: 'endDate', headerText: 'End Date', type: 'date', format: 'yMd', width: 130 },
    { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 100 },
    { field: 'progress', headerText: 'Progress', width: 110 },
    { field: 'priority', headerText: 'Priority', width: 120 },
    { field: 'approved', headerText: 'Approved', displayAsCheckBox: true, textAlign: 'Center', width: 110 },
    { field: 'designation', headerText: 'Designation', width: 200 }
];
ej.grids.Grid.Inject(ej.grids.Page);
ej.treegrid.TreeGrid.Inject(ej.treegrid.Page);
var grid = new ej.grids.Grid({ dataSource: flattenTasks(sampleData), height: 300, allowPaging: true, pageSettings: { pageSize: 10 }, columns: taskColumns });
grid.appendTo('#data-grid');
var treeGrid = new ej.treegrid.TreeGrid({ dataSource: sampleData, childMapping: 'subtasks', treeColumnIndex: 0, height: 300, allowPaging: true, pageSettings: { pageSize: 10 },
    columns: [
        { field: 'taskName', headerText: 'Task Name', width: 230 }, { field: 'taskID', headerText: 'Task ID', width: 100 },
        { field: 'startDate', headerText: 'Start Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'endDate', headerText: 'End Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 100 },
        { field: 'progress', headerText: 'Progress', width: 110 }, { field: 'priority', headerText: 'Priority', width: 120 },
        { field: 'approved', headerText: 'Approved', displayAsCheckBox: true, textAlign: 'Center', width: 110 },
        { field: 'designation', headerText: 'Designation', width: 200 }
    ]
});
treeGrid.appendTo('#tree-grid');
var gridContainer = document.getElementById('data-grid');
var treeGridContainer = document.getElementById('tree-grid');
new ej.buttons.Switch({ checked: false, change: function (args) {
    gridContainer.hidden = args.checked;
    treeGridContainer.hidden = !args.checked;
    gridContainer.style.display = args.checked ? 'none' : 'block';
    treeGridContainer.style.display = args.checked ? 'block' : 'none';
    args.checked ? treeGrid.refresh() : grid.refresh();
} }).appendTo('#view-switch');
