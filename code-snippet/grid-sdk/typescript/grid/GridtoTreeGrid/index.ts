import { Grid, Page as GridPage } from '@syncfusion/ej2-grids';
import { Page as TreeGridPage, TreeGrid } from '@syncfusion/ej2-treegrid';
import { Switch } from '@syncfusion/ej2-buttons';
import { sampleData, TaskData } from './data';
 
Grid.Inject(GridPage);
TreeGrid.Inject(TreeGridPage);
 
const gridContainer = document.getElementById('data-grid');
const treeGridContainer = document.getElementById('tree-grid');
const switchElement = document.getElementById('view-switch');
 
if (!gridContainer || !treeGridContainer || !switchElement) {
    throw new Error('The grid, tree grid, or view switch element is missing.');
}
 
function flattenTasks(tasks: TaskData[]): TaskData[] {
    const flattened: TaskData[] = [];
 
    tasks.forEach(task => {
        flattened.push(task);
        if (task.subtasks) {
            flattened.push(...flattenTasks(task.subtasks));
        }
    });
 
    return flattened;
}
 
const grid = new Grid({
    dataSource: flattenTasks(sampleData),
    height: 300,
    allowPaging: true,
    allowFiltering: false,
    allowSorting: false,
    pageSettings: { pageSize: 10 },
    columns: [
        { field: 'taskID', headerText: 'Task ID', width: 100 },
        { field: 'taskName', headerText: 'Task Name', width: 230 },
        { field: 'startDate', headerText: 'Start Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'endDate', headerText: 'End Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 100 },
        { field: 'progress', headerText: 'Progress', width: 110 },
        { field: 'priority', headerText: 'Priority', width: 120 },
        { field: 'approved', headerText: 'Approved', displayAsCheckBox: true, textAlign: 'Center', width: 110 },
        { field: 'designation', headerText: 'Designation', width: 200 }
    ]
});
grid.appendTo(gridContainer);
 
const treeGrid = new TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 0,
    height: 300,
    allowPaging: true,
    allowFiltering: false,
    allowSorting: false,
    pageSettings: { pageSize: 10 },
    columns: [
        { field: 'taskName', headerText: 'Task Name', width: 230 },
        { field: 'taskID', headerText: 'Task ID', width: 100 },
        { field: 'startDate', headerText: 'Start Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'endDate', headerText: 'End Date', type: 'date', format: 'yMd', width: 130 },
        { field: 'duration', headerText: 'Duration', textAlign: 'Right', width: 100 },
        { field: 'progress', headerText: 'Progress', width: 110 },
        { field: 'priority', headerText: 'Priority', width: 120 },
        { field: 'approved', headerText: 'Approved', displayAsCheckBox: true, textAlign: 'Center', width: 110 },
        { field: 'designation', headerText: 'Designation', width: 200 }
    ]
});
treeGrid.appendTo(treeGridContainer);
 
const viewSwitch = new Switch({
    checked: false,
    change: args => {
        gridContainer.hidden = args.checked;
        treeGridContainer.hidden = !args.checked;
 
        if (args.checked) {
            treeGrid.refresh();
        } else {
            grid.refresh();
        }
    }
});
viewSwitch.appendTo(switchElement);
 