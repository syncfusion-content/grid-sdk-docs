import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Filter, Page } from '@syncfusion/ej2-react-grids';
import { data } from './datasource';

function App() {
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent dataSource={data} height={350} allowFiltering={true} allowPaging={true} pageSettings={{ pageSize: 8 }} filterSettings={{ type: 'Excel' }}>
                    <ColumnsDirective>
                        <ColumnDirective field='EmployeeID' headerText='Employee ID' textAlign='Right' width='130' isPrimaryKey={true}></ColumnDirective>
                        <ColumnDirective field='Name' headerText='Name' width='170'></ColumnDirective>
                        <ColumnDirective field='Role' headerText='Role' width='190'></ColumnDirective>
                        <ColumnDirective field='Skills' headerText='Skills' width='260'></ColumnDirective>
                        <ColumnDirective field='Departments' headerText='Departments' width='220'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Filter, Page]} />
                </GridComponent>
            </div>
        </div>
    );
}

export default App;
