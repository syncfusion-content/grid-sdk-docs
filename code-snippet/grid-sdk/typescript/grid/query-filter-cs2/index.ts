import { Grid, Toolbar, Filter, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-grids';
import { ticketData } from './datasource.ts';
Grid.Inject(Toolbar, Filter, AdvancedFilter, QueryFilter);

const initialRule = {
    condition: 'and',
    rules: [
        { field: 'Priority', label: 'Priority', type: 'string', operator: 'equal', value: 'High' },
        { field: 'Status', label: 'Status', type: 'string', operator: 'notequal', value: 'Done' }
    ]
};

let grid: Grid = new Grid({
    dataSource: ticketData,
    height: 350,
    allowFiltering: true,
    filterSettings: { type: 'Excel' },
    allowAdvancedFiltering: true,
    allowQueryFilter: true,
    advancedFilterSettings: {
        queryBuilderSettings: {
            rule: initialRule
        }
    },
    columns: [
        { field: 'TicketID', headerText: 'Ticket ID', textAlign: 'Right', width: 120, isPrimaryKey: true },
        { field: 'Title', headerText: 'Title', width: 260 },
        { field: 'Assignee', headerText: 'Assignee', width: 150 },
        { field: 'Priority', headerText: 'Priority', width: 130 },
        { field: 'Status', headerText: 'Status', width: 130 },
        { field: 'EstimatedHours', headerText: 'Estimated Hours', textAlign: 'Right', width: 150 },
        { field: 'DueDate', headerText: 'Due Date', format: 'yMd', textAlign: 'Right', width: 140 }
    ]
});
grid.appendTo('#Grid');
