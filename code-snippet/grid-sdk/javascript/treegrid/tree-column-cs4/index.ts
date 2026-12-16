import { TreeGrid } from '@syncfusion/ej2-treegrid';
import { expandData } from './datasource';

let treeGridObj: TreeGrid = new TreeGrid({
    dataSource: expandData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    expandStateMapping: 'isExpanded',
    columns: [
        { field: 'taskID', headerText: 'Task ID', width: 70, textAlign: 'Right' },
        { field: 'taskName', headerText: 'Task Name', width: 200 },
        { field: 'startDate', headerText: 'Start Date', width: 90, format: 'yMd', textAlign: 'Right' },
        { field: 'endDate', headerText: 'End Date', width: 90, format: 'yMd', textAlign: 'Right' },
        { field: 'duration', headerText: 'Duration', width: 80, textAlign: 'Right' },
        { field: 'progress', headerText: 'Progress', width: 80 },
        { field: 'priority', headerText: 'Priority', width: 90 }
    ]
});

treeGridObj.appendTo('#TreeGrid');
