import { Grid, Filter, Page } from '@syncfusion/ej2-grids';
import { employeeData } from './datasource.ts';

Grid.Inject(Filter, Page);

let grid: Grid = new Grid({
    dataSource: employeeData,
    allowFiltering: true,
    allowPaging: true,
    pageSettings: { pageSize: 8 },
    filterSettings: { type: 'Excel' },
    height: 350,
    columns: [
        { field: 'EmployeeID', headerText: 'Employee ID', textAlign: 'Right', width: 130, isPrimaryKey: true },
        { field: 'Name', headerText: 'Name', width: 170 },
        { field: 'Role', headerText: 'Role', width: 190 },
        { field: 'Skills', headerText: 'Skills', width: 260 },
        { field: 'Departments', headerText: 'Departments', width: 220 }
    ]
});
grid.appendTo('#Grid');
