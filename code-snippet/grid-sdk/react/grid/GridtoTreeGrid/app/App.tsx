import * as React from 'react';
import { useRef, useState } from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page as GridPage } from '@syncfusion/ej2-react-grids';
import { TreeGridComponent, Inject as TreeInject, Page as TreePage } from '@syncfusion/ej2-react-treegrid';
import { ChangeEventArgs, SwitchComponent } from '@syncfusion/ej2-react-buttons';

const sampleData: any[] = [
 { taskID: 1, taskName: 'Planning', startDate: new Date('02/03/2017'), endDate: new Date('02/07/2017'), duration: 5, progress: 100, priority: 'Normal', approved: false, designation: 'Vice President', subtasks: [
  { taskID: 2, taskName: 'Plan timeline', startDate: new Date('02/03/2017'), endDate: new Date('02/07/2017'), duration: 5, progress: 100, priority: 'Normal', approved: false, designation: 'Chief Executive Officer' },
  { taskID: 3, taskName: 'Plan budget', startDate: new Date('02/03/2017'), endDate: new Date('02/07/2017'), duration: 5, progress: 100, priority: 'Low', approved: true, designation: 'Chief Executive Officer' }]},
 { taskID: 6, taskName: 'Design', startDate: new Date('02/10/2017'), endDate: new Date('02/14/2017'), duration: 3, progress: 86, priority: 'High', approved: false, designation: 'Vice President', subtasks: [
  { taskID: 7, taskName: 'Software Specification', startDate: new Date('02/10/2017'), endDate: new Date('02/12/2017'), duration: 3, progress: 60, priority: 'Normal', approved: false, designation: 'Sales Representative' }]}
];
function flattenTasks(tasks: any[]): any[] { return tasks.flatMap(task => [task, ...(task.subtasks ? flattenTasks(task.subtasks) : [])]); }
function App() {
 const [showTree, setShowTree] = useState(false); const gridRef = useRef<GridComponent>(null); const treeRef = useRef<TreeGridComponent>(null);
 const changeView = (args: ChangeEventArgs) => { setShowTree(args.checked); args.checked ? treeRef.current?.refresh() : gridRef.current?.refresh(); };
 return (<div><h1>Project Tasks</h1><div><span>Data Grid</span><SwitchComponent change={changeView}/><span>TreeGrid</span></div>
 <div hidden={showTree}><GridComponent ref={gridRef} dataSource={flattenTasks(sampleData)} height={300} allowPaging={true} pageSettings={{ pageSize: 10 }}><ColumnsDirective><ColumnDirective field="taskID" headerText="Task ID" width={100}/><ColumnDirective field="taskName" headerText="Task Name" width={230}/><ColumnDirective field="startDate" headerText="Start Date" type="date" format="yMd" width={130}/><ColumnDirective field="endDate" headerText="End Date" type="date" format="yMd" width={130}/><ColumnDirective field="duration" headerText="Duration" textAlign="Right" width={100}/><ColumnDirective field="progress" headerText="Progress" width={110}/><ColumnDirective field="priority" headerText="Priority" width={120}/><ColumnDirective field="approved" headerText="Approved" displayAsCheckBox={true} textAlign="Center" width={110}/><ColumnDirective field="designation" headerText="Designation" width={200}/></ColumnsDirective><Inject services={[GridPage]}/></GridComponent></div>
 <div hidden={!showTree}><TreeGridComponent ref={treeRef} dataSource={sampleData} childMapping="subtasks" treeColumnIndex={0} height={300} allowPaging={true} pageSettings={{ pageSize: 10 }}><ColumnsDirective><ColumnDirective field="taskName" headerText="Task Name" width={230}/><ColumnDirective field="taskID" headerText="Task ID" width={100}/><ColumnDirective field="startDate" headerText="Start Date" type="date" format="yMd" width={130}/><ColumnDirective field="endDate" headerText="End Date" type="date" format="yMd" width={130}/><ColumnDirective field="duration" headerText="Duration" textAlign="Right" width={100}/><ColumnDirective field="progress" headerText="Progress" width={110}/><ColumnDirective field="priority" headerText="Priority" width={120}/><ColumnDirective field="approved" headerText="Approved" displayAsCheckBox={true} textAlign="Center" width={110}/><ColumnDirective field="designation" headerText="Designation" width={200}/></ColumnsDirective><TreeInject services={[TreePage]}/></TreeGridComponent></div></div>);
}
export default App;
