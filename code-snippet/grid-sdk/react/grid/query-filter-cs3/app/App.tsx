import * as React from 'react';
import { useRef, useState } from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, Filter, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-react-grids';
import { ticketData } from './datasource';

function App() {
    const gridRef = useRef<GridComponent>(null);
    const [queryText, setQueryText] = useState<string>('');
    const applyQuery = () => {
        gridRef.current!.applyQueryFilter('[Priority] = "High" AND [Status] != "Done"');
    };
    const getQuery = () => {
        const query = gridRef.current!.getQueryFilter();
        setQueryText(query || 'No query applied');
    };
    const openDialog = () => {
        gridRef.current!.openAdvancedFilterDialog();
    };
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div style={{ marginBottom: 10 }}>
                    <button className='e-btn' onClick={applyQuery}>Apply query</button>
                    <button className='e-btn' onClick={getQuery}>Get query</button>
                    <button className='e-btn' onClick={openDialog}>Open Advanced Filter</button>
                </div>
                <div style={{ marginBottom: 10, fontWeight: 500 }}>Active query: {queryText}</div>
                <GridComponent ref={gridRef} dataSource={ticketData} height={350} allowFiltering={true} filterSettings={{ type: 'Excel' }} allowAdvancedFiltering={true} allowQueryFilter={true}>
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