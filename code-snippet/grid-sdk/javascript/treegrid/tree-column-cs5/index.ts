import { TreeGrid } from '@syncfusion/ej2-treegrid';
import { sampleData } from './datasource';

let collapsingData: number[] = [];

function setStorageData(): void {
    window.localStorage.setItem('collapsingData', JSON.stringify(collapsingData));
}

let treeGridObj: TreeGrid = new TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 1,
    height: 250,
    dataBound: () => {
        if (treeGridObj.initialRender && window.localStorage != null) {
            let collapsedKeys: number[] = JSON.parse(window.localStorage.getItem('collapsingData') as string);
            if (collapsedKeys != null) {
                for (let i = 0; i < collapsedKeys.length; i++) {
                    treeGridObj.collapseByKey(collapsedKeys[i]);
                }
            }
        }
    },
    collapsed: (args: any) => {
        collapsingData.push(args.data.taskID);
        setStorageData();
    },
    expanded: (args: any) => {
        let index: number = collapsingData.indexOf(args.data.taskID);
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
