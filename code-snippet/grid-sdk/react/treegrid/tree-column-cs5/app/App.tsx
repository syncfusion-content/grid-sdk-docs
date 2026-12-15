import * as React from 'react';
import { ColumnDirective, ColumnsDirective, TreeGridComponent } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from './datasource';
import './index.css';

function App() {
    const treegrid = React.useRef<TreeGridComponent>(null);

    const getCollapsedKeys = (): number[] => JSON.parse(window.localStorage.getItem('collapsingData') || '[]');

    const dataBound = (): void => {
        if (treegrid.current.initialRender) {
            getCollapsedKeys().forEach((key: number) => treegrid.current.collapseByKey(key));
        }
    };

    const collapsed = (args: any): void => {
        const keys: number[] = getCollapsedKeys();
        if (keys.indexOf(args.data.taskID) === -1) {
            keys.push(args.data.taskID);
        }
        window.localStorage.setItem('collapsingData', JSON.stringify(keys));
    };

    const expanded = (args: any): void => {
        const keys: number[] = getCollapsedKeys().filter((key: number) => key !== args.data.taskID);
        window.localStorage.setItem('collapsingData', JSON.stringify(keys));
    };

    return <TreeGridComponent ref={treegrid} dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='250'
        enablePersistence={true} dataBound={dataBound} collapsed={collapsed} expanded={expanded}>
        <ColumnsDirective>
            <ColumnDirective field='taskID' headerText='Task ID' width='70' textAlign='Right' isPrimaryKey={true} />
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
