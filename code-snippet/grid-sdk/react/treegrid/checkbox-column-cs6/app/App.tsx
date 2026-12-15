import * as React from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from './datasource';
import './index.css';

function App() {
    const rowDataBound = (args: any): void => {
        if (!args.data.hasChildRecords) {
            (args.row.querySelector('.e-checkbox-wrapper') as HTMLElement).style.display = 'none';
        }
    };

    return <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='250' hierarchyCheckboxMode='hierarchy' rowDataBound={rowDataBound}>
        <ColumnsDirective>
            <ColumnDirective field='taskID' headerText='Task ID' textAlign='Right' width='90' />
            <ColumnDirective field='taskName' headerText='Task Name' textAlign='Left' width='180' showCheckbox={true} />
            <ColumnDirective field='startDate' headerText='Start Date' textAlign='Right' format='yMd' type='date' width='90' />
            <ColumnDirective field='duration' headerText='Duration' textAlign='Right' width='80' />
        </ColumnsDirective>
    </TreeGridComponent>;
}
export default App;
