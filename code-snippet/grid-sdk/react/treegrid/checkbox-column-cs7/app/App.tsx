import * as React from 'react';
import { useRef } from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from './datasource';
import './index.css';

function App() {
    const treegridRef = useRef<TreeGridComponent>(null);

    const checkboxChange = (args: any): void => {
        if (args.checked) {
            setTimeout(() => {
                const checkedRows = treegridRef.current?.element.querySelectorAll('.e-check') ?? [];
                checkedRows.forEach((row: Element) => {
                    row.closest('tr')?.classList.add('bgcolor');
                });
            }, 0);
        } else {
            setTimeout(() => {
                const coloredRows = treegridRef.current?.element.querySelectorAll('.bgcolor') ?? [];
                coloredRows.forEach((row: Element) => {
                    if (row.querySelector('.e-uncheck') || row.querySelector('.e-stop')) {
                        row.classList.remove('bgcolor');
                    }
                });
            }, 0);
        }
    };

    return <TreeGridComponent ref={treegridRef} dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='250' hierarchyCheckboxMode='hierarchy' checkboxChange={checkboxChange}>
        <ColumnsDirective>
            <ColumnDirective field='taskID' headerText='Task ID' textAlign='Right' width='90' />
            <ColumnDirective field='taskName' headerText='Task Name' textAlign='Left' width='180' showCheckbox={true} />
            <ColumnDirective field='startDate' headerText='Start Date' textAlign='Right' format='yMd' type='date' width='90' />
            <ColumnDirective field='duration' headerText='Duration' textAlign='Right' width='80' />
        </ColumnsDirective>
    </TreeGridComponent>;
}
export default App;
