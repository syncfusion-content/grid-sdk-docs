import * as React from 'react';
import { useRef, useState } from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-react-grids';
import { data } from './datasource';

function App() {
    const gridRef = useRef<GridComponent>(null);
    const [queryText, setQueryText] = useState<string>('');
    const applyQuery = () => {
        gridRef.current!.applyQueryFilter('[Freight] > 50 AND [ShipCountry] = "USA"');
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
                <GridComponent ref={gridRef} dataSource={data} height={350} allowFiltering={true} allowAdvancedFiltering={true} allowQueryFilter={true}>
                    <ColumnsDirective>
                        <ColumnDirective field='OrderID' headerText='Order ID' textAlign='Right' width='120' isPrimaryKey={true}></ColumnDirective>
                        <ColumnDirective field='CustomerID' headerText='Customer ID' width='140'></ColumnDirective>
                        <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150'></ColumnDirective>
                        <ColumnDirective field='ShipCity' headerText='Ship City' width='150'></ColumnDirective>
                        <ColumnDirective field='Freight' headerText='Freight' format='C2' textAlign='Right' width='120'></ColumnDirective>
                        <ColumnDirective field='OrderDate' headerText='Order Date' format='yMd' textAlign='Right' width='140'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Toolbar, AdvancedFilter, QueryFilter]} />
                </GridComponent>
            </div>
        </div>
    );
}

export default App;