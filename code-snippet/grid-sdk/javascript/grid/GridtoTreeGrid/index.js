var sampleData = [
    { taskID: 1, taskName: 'Planning', startDate: new Date('02/03/2017'), endDate: new Date('02/07/2017'), duration: 5, progress: 100, priority: 'Normal', approved: false, designation: 'Vice President',
      subtasks: [
        { taskID: 2, taskName: 'Plan timeline', startDate: new Date('02/03/2017'), endDate: new Date('02/07/2017'), duration: 5, progress: 100, priority: 'Normal', approved: false, designation: 'Chief Executive Officer' },
        { taskID: 3, taskName: 'Plan budget', startDate: new Date('02/03/2017'), endDate: new Date('02/07/2017'), duration: 5, progress: 100, priority: 'Low', approved: true, designation: 'Chief Executive Officer' },
        { taskID: 4, taskName: 'Allocate resources', startDate: new Date('02/03/2017'), endDate: new Date('02/07/2017'), duration: 5, progress: 100, priority: 'Critical', approved: false, designation: 'Chief Executive Officer' }
      ] },
    { taskID: 6, taskName: 'Design', startDate: new Date('02/10/2017'), endDate: new Date('02/14/2017'), duration: 3, progress: 86, priority: 'High', approved: false, designation: 'Vice President',
      subtasks: [
        { taskID: 7, taskName: 'Software Specification', startDate: new Date('02/10/2017'), endDate: new Date('02/12/2017'), duration: 3, progress: 60, priority: 'Normal', approved: false, designation: 'Sales Representative' },
        { taskID: 8, taskName: 'Develop prototype', startDate: new Date('02/10/2017'), endDate: new Date('02/12/2017'), duration: 3, progress: 100, priority: 'Critical', approved: false, designation: 'Sales Representative' }
      ] }
];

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
    args.checked ? treeGrid.refresh() : grid.refresh();
} }).appendTo('#view-switch');
