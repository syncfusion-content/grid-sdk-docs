import { TreeGrid } from '@syncfusion/ej2-treegrid';
import { sampleData } from './datasource';

let treeGridObj: TreeGrid = new TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    queryCellInfo: (args: any) => {
        if (!args.data.hasChildRecords && args.column.index == treeGridObj.treeColumnIndex) {
            args.cell.classList.add('indents');
        }
    },
    columns: [
        { field: 'taskID', headerText: 'Task ID', textAlign: 'Right', width: 90 },
        { field: 'taskName', headerText: 'Task Name', textAlign: 'Left', width: 180 },
        { field: 'startDate', headerText: 'Start Date', textAlign: 'Right', format: 'yMd', width: 90 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 80 }
    ]
});

treeGridObj.appendTo('#TreeGrid');
