import * as React from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { expandData } from './datasource';
import './index.css';

function App() {
    return <TreeGridComponent dataSource={expandData} treeColumnIndex={1} childMapping='subtasks' height='250' expandStateMapping='isExpanded'>
        <ColumnsDirective>
            <ColumnDirective field='taskID' headerText='Task ID' width='70' textAlign='Right' />
            <ColumnDirective field='taskName' headerText='Task Name' width='200' />
            <ColumnDirective field='startDate' headerText='Start Date' width='90' format='yMd' type='date' textAlign='Right' />
            <ColumnDirective field='endDate' headerText='End Date' width='90' format='yMd' type='date' textAlign='Right' />
            <ColumnDirective field='duration' headerText='Duration' width='80' textAlign='Right' />
            <ColumnDirective field='progress' headerText='Progress' width='80' />
            <ColumnDirective field='priority' headerText='Priority' width='90' />
        </ColumnsDirective>
    </TreeGridComponent>;
}
export default App;
