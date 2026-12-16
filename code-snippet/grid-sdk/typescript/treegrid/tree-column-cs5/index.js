var collapsingData = [];

function setStorageData() {
    window.localStorage.setItem('collapsingData', JSON.stringify(collapsingData));
}

var treeGridObj = new ej.treegrid.TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    dataBound: function () {
        if (treeGridObj.initialRender && window.localStorage != null) {
            var collapsedKeys = JSON.parse(window.localStorage.getItem('collapsingData'));
            if (collapsedKeys != null) {
                for (var i = 0; i < collapsedKeys.length; i++) {
                    treeGridObj.collapseByKey(collapsedKeys[i]);
                }
            }
        }
    },
    collapsed: function (args) {
        collapsingData.push(args.data.taskID);
        setStorageData();
    },
    expanded: function (args) {
        var index = collapsingData.indexOf(args.data.taskID);
        if (index > -1) {
            collapsingData.splice(index, 1);
        }
        setStorageData();
    },
    columns: [
        { field: 'taskID', headerText: 'Task ID', isPrimaryKey: true, textAlign: 'Right', width: 90 },
        { field: 'taskName', headerText: 'Task Name', textAlign: 'Left', width: 180 },
        { field: 'startDate', headerText: 'Start Date', textAlign: 'Right', format: 'yMd', width: 90 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 80 }
    ]
});

treeGridObj.appendTo('#TreeGrid');
