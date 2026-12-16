import * as React from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from './datasource';
import './index.css';

function App() {
    const treegrid = React.useRef<TreeGridComponent>(null);

    const queryCellInfo = (args: any): void => {
        if (!args.data.hasChildRecords && args.column.index === treegrid.current.treeColumnIndex) {
            args.cell.classList.add('indents');
        }
    };

    return <TreeGridComponent ref={treegrid} dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='250' queryCellInfo={queryCellInfo}>
        <ColumnsDirective>
            <ColumnDirective field='taskID' headerText='Task ID' width='90' />
            <ColumnDirective field='taskName' headerText='Task Name' width='180' />
            <ColumnDirective field='startDate' headerText='Start Date' format='yMd' type='date' width='90' />
            <ColumnDirective field='duration' headerText='Duration' width='80' />
        </ColumnsDirective>
    </TreeGridComponent>;
}
export default App;
