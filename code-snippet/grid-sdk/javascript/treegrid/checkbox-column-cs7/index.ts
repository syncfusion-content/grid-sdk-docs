import { TreeGrid } from '@syncfusion/ej2-treegrid';
import { sampleData } from './datasource';

let treeGridObj: TreeGrid = new TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    hierarchyCheckboxMode: 'hierarchy',
    checkboxChange: () => {
        setTimeout(() => {
            const checkedIndexes: number[] = treeGridObj.getCheckedRowIndexes();
            for (let i = 0; i < treeGridObj.getCurrentViewRecords().length; i++) {
                treeGridObj.getRowByIndex(i).classList.toggle('bgcolor', checkedIndexes.indexOf(i) !== -1);
            }
        }, 0);
    },
    columns: [
        { field: 'taskID', headerText: 'Task ID', textAlign: 'Right', width: 90 },
        { field: 'taskName', headerText: 'Task Name', textAlign: 'Left', width: 180, showCheckbox: true },
        { field: 'startDate', headerText: 'Start Date', textAlign: 'Right', format: 'yMd', width: 90 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 80 }
    ]
});

treeGridObj.appendTo('#TreeGrid');
