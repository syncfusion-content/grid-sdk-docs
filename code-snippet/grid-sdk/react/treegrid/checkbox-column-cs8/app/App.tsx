import * as React from 'react';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { ColumnDirective, ColumnsDirective, Edit, Filter, Inject, TreeGridComponent, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { showCheckBoxData } from './datasource';
import './index.css';

const hierarchyModeData = [
    { text: 'Self', value: 'self' },
    { text: 'Hierarchy', value: 'hierarchy' },
    { text: 'Filtered Hierarchy', value: 'filteredHierarchy' }
];
const hierarchyModeFields = { text: 'text', value: 'value' };
const toolbarOptions = ['Search', 'Delete'];
const editSettings = { allowDeleting: true };

const getStatusClass = (status: string): string => status.toLowerCase().replace(/\s+/g, '-');

const statusTemplate = (props: any) => (
    <span className={'status-badge ' + getStatusClass(props.status)}>{props.status}</span>
);

function App() {
    let treegrid: any;

    const onModeChange = (args: any) => {
        if (treegrid) {
            treegrid.hierarchyCheckboxMode = args.value;
            treegrid.dataBind();
        }
    };

    return (
        <div className="control-section">
            <div className="content-wrapper">
                <div className="checkboxprop">
                    <div className="checkboxmode">
                        <span>Hierarchy Checkbox Mode</span>
                        <div className="checkboxmode">
                            <DropDownListComponent id="hierarchyModes" tabIndex={1} width="180px" dataSource={hierarchyModeData}
                                fields={hierarchyModeFields} value="self" change={onModeChange} />
                        </div>
                    </div>
                </div>
                <TreeGridComponent id="TreeGrid" ref={(g) => { treegrid = g; }} aria-label="Tree Grid"
                    dataSource={showCheckBoxData} childMapping="subTasks" treeColumnIndex={1} toolbar={toolbarOptions}
                    allowFiltering={true} height={380} editSettings={editSettings} hierarchyCheckboxMode="self">
                    <ColumnsDirective>
                        <ColumnDirective field="taskID" visible={false} isPrimaryKey={true} />
                        <ColumnDirective field="taskName" headerText="Task Name" width="270" showCheckbox={true} />
                        <ColumnDirective field="assignee" headerText="Employee" width="180" />
                        <ColumnDirective field="designation" headerText="Designation" width="220" />
                        <ColumnDirective field="priority" headerText="Priority" width="140" />
                        <ColumnDirective field="status" headerText="Status" width="120" template={statusTemplate} />
                        <ColumnDirective field="progress" headerText="Progress" width="120" textAlign="Right" />
                    </ColumnsDirective>
                    <Inject services={[Filter, Toolbar, Edit]} />
                </TreeGridComponent>
            </div>
        </div>
    );
}
export default App;
