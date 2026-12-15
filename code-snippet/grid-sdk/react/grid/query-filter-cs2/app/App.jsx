import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, Filter, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-react-grids';
import { ticketData } from './datasource';

function App() {
    const initialRule = {
        condition: 'and',
        rules: [
            { field: 'Priority', label: 'Priority', type: 'string', operator: 'equal', value: 'High' },
            { field: 'Status', label: 'Status', type: 'string', operator: 'notequal', value: 'Done' }
        ]
    };
    const advancedFilterSettings = {
        queryBuilderSettings: {
            rule: initialRule
        }
    };
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent dataSource={ticketData} height={350} allowFiltering={true} filterSettings={{ type: 'Excel' }} allowAdvancedFiltering={true} allowQueryFilter={true} advancedFilterSettings={advancedFilterSettings}>
                    <ColumnsDirective>
                        <ColumnDirective field='TicketID' headerText='Ticket ID' textAlign='Right' width='120' isPrimaryKey={true}></ColumnDirective>
                        <ColumnDirective field='Title' width='260'></ColumnDirective>
                        <ColumnDirective field='Assignee' width='150'></ColumnDirective>
                        <ColumnDirective field='Priority' width='130'></ColumnDirective>
                        <ColumnDirective field='Status' width='130'></ColumnDirective>
                        <ColumnDirective field='EstimatedHours' headerText='Estimated Hours' textAlign='Right' width='150'></ColumnDirective>
                        <ColumnDirective field='DueDate' headerText='Due Date' format='yMd' textAlign='Right' width='140'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Toolbar, Filter, AdvancedFilter, QueryFilter]} />
                </GridComponent>
            </div>
        </div>
    );
}

export default App;