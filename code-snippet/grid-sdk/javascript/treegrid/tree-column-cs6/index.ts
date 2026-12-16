import { TreeGrid } from '@syncfusion/ej2-treegrid';
import { sampleData } from './datasource';

function showMessage(text: string): void {
    document.getElementById('message')!.textContent = text;
}

let treeGridObj: TreeGrid = new TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    expanding: () => showMessage('Expanding event is triggered'),
    expanded: () => showMessage('Expanded event is triggered'),
    collapsing: () => showMessage('Collapsing event is triggered'),
    collapsed: () => showMessage('Collapsed event is triggered'),
    columns: [
        { field: 'taskID', headerText: 'Task ID', isPrimaryKey: true, textAlign: 'Right', width: 90 },
        { field: 'taskName', headerText: 'Task Name', textAlign: 'Left', width: 180 },
        { field: 'startDate', headerText: 'Start Date', textAlign: 'Right', format: 'yMd', width: 90 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 80 }
    ]
});

treeGridObj.appendTo('#TreeGrid');
