import * as React from 'react';
import { useRef, useState } from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { sampleData } from './datasource';
import './index.css';

function App() {
    const treegridRef = useRef<TreeGridComponent>(null);
    const [message, setMessage] = useState<string>('');

    const getCheckedRecords = (): void => {
        const checkedRecords: any[] = treegridRef.current?.getCheckedRecords() ?? [];
        const content: string[] = checkedRecords.map((record: any) =>
            `TaskID: ${record.taskID}, Task Name: ${record.taskName}, Date: ${record.startDate.toLocaleDateString()}, Duration: ${record.duration}`
        );
        setMessage(content.join('\n'));
    };

    const getCheckedRowIndexes = (): void => {
        const checkedIndexes: number[] = treegridRef.current?.getCheckedRowIndexes() ?? [];
        setMessage('Checked records Index: ' + checkedIndexes);
    };

    return (<div>
        <div>
            <label style={{ padding: '30px 17px 0 0' }}>Get the checked record details :</label>
            <ButtonComponent cssClass='e-info' onClick={getCheckedRecords}>Checked Records</ButtonComponent>
            <ButtonComponent cssClass='e-info' onClick={getCheckedRowIndexes}>Checked Index</ButtonComponent>
        </div>
        <p style={{ color: 'red', marginLeft: '180px', whiteSpace: 'pre-line' }}>{message}</p>
        <TreeGridComponent ref={treegridRef} dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='250' hierarchyCheckboxMode='hierarchy'>
            <ColumnsDirective>
                <ColumnDirective field='taskID' headerText='Task ID' textAlign='Right' width='90' />
                <ColumnDirective field='taskName' headerText='Task Name' textAlign='Left' width='180' showCheckbox={true} />
                <ColumnDirective field='startDate' headerText='Start Date' textAlign='Right' format='yMd' type='date' width='90' />
                <ColumnDirective field='duration' headerText='Duration' textAlign='Right' width='80' />
            </ColumnsDirective>
        </TreeGridComponent>
    </div>);
}
export default App;
