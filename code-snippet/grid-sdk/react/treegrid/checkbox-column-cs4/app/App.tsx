import * as React from 'react';
import { useRef } from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from './datasource';
import './index.css';

function App() {
    const treegridRef = useRef<TreeGridComponent>(null);

    const dataBound = (): void => {
        if (treegridRef.current?.initialRender) {
            const selectCheckBoxIndexes: number[] = [2, 3, 4, 5];
            treegridRef.current.selectCheckboxes(selectCheckBoxIndexes);
        }
    };

    return <TreeGridComponent ref={treegridRef} dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='250' hierarchyCheckboxMode='hierarchy' dataBound={dataBound}>
        <ColumnsDirective>
            <ColumnDirective field='taskID' headerText='Task ID' textAlign='Right' width='90' />
            <ColumnDirective field='taskName' headerText='Task Name' textAlign='Left' width='180' showCheckbox={true} />
            <ColumnDirective field='startDate' headerText='Start Date' textAlign='Right' format='yMd' type='date' width='90' />
            <ColumnDirective field='duration' headerText='Duration' textAlign='Right' width='80' />
        </ColumnsDirective>
    </TreeGridComponent>;
}
export default App;
