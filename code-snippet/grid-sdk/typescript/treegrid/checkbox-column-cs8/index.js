ej.treegrid.TreeGrid.Inject(ej.treegrid.Filter, ej.treegrid.Toolbar, ej.treegrid.Edit);

var getStatusClass = function (status) {
    return status.toLowerCase().replace(/\s+/g, '-');
};

var treegrid = new ej.treegrid.TreeGrid({
    dataSource: showCheckBoxData,
    childMapping: 'subTasks',
    treeColumnIndex: 1,
    height: 380,
    allowFiltering: true,
    toolbar: ['Search', 'Delete'],
    editSettings: { allowDeleting: true },
    hierarchyCheckboxMode: 'self',
    queryCellInfo: function (args) {
        if (args.column.field === 'status' && args.data) {
            var badge = document.createElement('span');
            badge.className = 'status-badge ' + getStatusClass(args.data.status);
            badge.textContent = args.data.status;
            args.cell.textContent = '';
            args.cell.appendChild(badge);
        }
    },
    columns: [
        { field: 'taskID', visible: false, isPrimaryKey: true },
        { field: 'taskName', headerText: 'Task Name', width: 270, showCheckbox: true },
        { field: 'assignee', headerText: 'Employee', width: 180 },
        { field: 'designation', headerText: 'Designation', width: 220 },
        { field: 'priority', headerText: 'Priority', width: 140 },
        { field: 'status', headerText: 'Status', width: 120 },
        { field: 'progress', headerText: 'Progress', width: 120, textAlign: 'Right' }
    ]
});

treegrid.appendTo('#TreeGrid');

var hierarchyModes = new ej.dropdowns.DropDownList({
    dataSource: [
        { id: 'self', name: 'Self' },
        { id: 'hierarchy', name: 'Hierarchy' },
        { id: 'filteredHierarchy', name: 'Filtered Hierarchy' }
    ],
    fields: { text: 'name', value: 'id' },
    value: 'self',
    width: '180px',
    change: function (args) {
        treegrid.hierarchyCheckboxMode = args.value;
    }
});

hierarchyModes.appendTo('#hierarchyModes');
