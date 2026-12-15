import { TreeGrid } from '@syncfusion/ej2-treegrid';
import { sampleData } from './datasource';

let treeGridObj: TreeGrid = new TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    hierarchyCheckboxMode: 'hierarchy',
    columns: [
        { field: 'taskID', headerText: 'Task ID', textAlign: 'Right', width: 90 },
        { field: 'taskName', headerText: 'Task Name', textAlign: 'Left', width: 180, showCheckbox: true },
        { field: 'startDate', headerText: 'Start Date', textAlign: 'Right', format: 'yMd', width: 90 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 80 }
    ]
});

treeGridObj.appendTo('#TreeGrid');

document.getElementById('checked-records-btn')!.addEventListener('click', () => {
    const records: any[] = treeGridObj.getCheckedRecords();
    let content = '';
    records.forEach((record: any) => {
        content += 'TaskID: ' + record.taskID + ', Task Name: ' + record.taskName +
            ', Date: ' + record.startDate + ', Duration: ' + record.duration + '<br>';
    });
    document.getElementById('message')!.innerHTML = content;
});

document.getElementById('checked-index-btn')!.addEventListener('click', () => {
    const indexes: number[] = treeGridObj.getCheckedRowIndexes();
    document.getElementById('message')!.innerHTML = 'Checked records Index: ' + indexes;
});
