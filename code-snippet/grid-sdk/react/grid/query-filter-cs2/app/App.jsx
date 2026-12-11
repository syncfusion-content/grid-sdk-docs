import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-react-grids';
import { data } from './datasource';

function App() {
    const initialRule = {
        condition: 'and',
        rules: [
            { field: 'Freight', label: 'Freight', type: 'number', operator: 'greaterthan', value: 50 },
            { field: 'ShipCountry', label: 'Ship Country', type: 'string', operator: 'equal', value: 'USA' }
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
                <GridComponent dataSource={data} height={350} allowFiltering={true} allowAdvancedFiltering={true} allowQueryFilter={true} advancedFilterSettings={advancedFilterSettings}>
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