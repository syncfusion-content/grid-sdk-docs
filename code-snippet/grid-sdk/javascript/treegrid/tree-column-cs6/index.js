function showMessage(text) {
    document.getElementById('message').textContent = text;
}

var treeGridObj = new ej.treegrid.TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    expanding: function () {
        showMessage('Expanding event is triggered');
    },
    expanded: function () {
        showMessage('Expanded event is triggered');
    },
    collapsing: function () {
        showMessage('Collapsing event is triggered');
    },
    collapsed: function () {
        showMessage('Collapsed event is triggered');
    },
    columns: [
        { field: 'taskID', headerText: 'Task ID', isPrimaryKey: true, textAlign: 'Right', width: 90 },
        { field: 'taskName', headerText: 'Task Name', textAlign: 'Left', width: 180 },
        { field: 'startDate', headerText: 'Start Date', textAlign: 'Right', format: 'yMd', width: 90 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 80 }
    ]
});

treeGridObj.appendTo('#TreeGrid');
