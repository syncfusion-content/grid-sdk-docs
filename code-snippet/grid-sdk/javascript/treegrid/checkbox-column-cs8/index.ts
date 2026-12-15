import { TreeGrid, Filter, Toolbar, Edit } from '@syncfusion/ej2-treegrid';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { showCheckBoxData } from './datasource';

TreeGrid.Inject(Filter, Toolbar, Edit);

type HierarchyCheckboxMode = 'self' | 'hierarchy' | 'filteredHierarchy';

const getStatusClass = (status: string): string => {
    return status.toLowerCase().replace(/\s+/g, '-');
};

let treegrid: TreeGrid = new TreeGrid({
    dataSource: showCheckBoxData,
    childMapping: 'subTasks',
    treeColumnIndex: 1,
    height: 380,
    allowFiltering: true,
    toolbar: ['Search', 'Delete'],
    editSettings: { allowDeleting: true },
    hierarchyCheckboxMode: 'self',
    queryCellInfo: (args: any) => {
        if (args.column.field === 'status' && args.data) {
            const badge: HTMLElement = document.createElement('span');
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

let hierarchyModes: DropDownList = new DropDownList({
    dataSource: [
        { id: 'self', name: 'Self' },
        { id: 'hierarchy', name: 'Hierarchy' },
        { id: 'filteredHierarchy', name: 'Filtered Hierarchy' }
    ],
    fields: { text: 'name', value: 'id' },
    value: 'self',
    width: '180px',
    change: (args: ChangeEventArgs) => {
        treegrid.hierarchyCheckboxMode = args.value as HierarchyCheckboxMode;
    }
});

hierarchyModes.appendTo('#hierarchyModes');
