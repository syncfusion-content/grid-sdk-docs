import * as React from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from './datasource';
import './index.css';

function App() {
    const [message, setMessage] = React.useState<string>('');

    const expanding = (): void => setMessage('Expanding event is triggered');
    const expanded = (): void => setMessage('Expanded event is triggered');
    const collapsing = (): void => setMessage('Collapsing event is triggered');
    const collapsed = (): void => setMessage('Collapsed event is triggered');

    return <div>
        <div style={{ marginLeft: '180px' }}><p style={{ color: 'red' }}>{message}</p></div>
        <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='250'
            expanding={expanding} expanded={expanded} collapsing={collapsing} collapsed={collapsed}>
            <ColumnsDirective>
                <ColumnDirective field='taskID' headerText='Task ID' width='70' textAlign='Right' isPrimaryKey={true} />
                <ColumnDirective field='taskName' headerText='Task Name' width='200' />
                <ColumnDirective field='startDate' headerText='Start Date' width='90' format='yMd' type='date' textAlign='Right' />
                <ColumnDirective field='duration' headerText='Duration' width='80' textAlign='Right' />
                <ColumnDirective field='progress' headerText='Progress' width='80' />
                <ColumnDirective field='priority' headerText='Priority' width='90' />
            </ColumnsDirective>
        </TreeGridComponent>
    </div>;
}
export default App;
