import { Component, ViewChild } from '@angular/core';
import { GridModule, GridComponent, PageService as GridPageService } from '@syncfusion/ej2-angular-grids';
import { TreeGridModule, TreeGridComponent, PageService as TreePageService } from '@syncfusion/ej2-angular-treegrid';
import { SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { sampleData as taskDataSource } from './datasource';

@Component({
    imports: [GridModule, TreeGridModule, SwitchModule],
    providers: [GridPageService, TreePageService],
    standalone: true,
    selector: 'app-root',
    template: `<h1>Project Tasks</h1><div><span>Data Grid</span><ejs-switch (change)="changeView($event)"></ejs-switch><span>TreeGrid</span></div>
    <div [hidden]="showTree"><ejs-grid #grid [dataSource]="flatData" height="300" [allowPaging]="true" [pageSettings]="pageSettings"><e-columns><e-column field="taskID" headerText="Task ID" width="100"></e-column><e-column field="taskName" headerText="Task Name" width="230"></e-column><e-column field="startDate" headerText="Start Date" type="date" format="yMd" width="130"></e-column><e-column field="endDate" headerText="End Date" type="date" format="yMd" width="130"></e-column><e-column field="duration" headerText="Duration" textAlign="Right" width="100"></e-column><e-column field="progress" headerText="Progress" width="110"></e-column><e-column field="priority" headerText="Priority" width="120"></e-column><e-column field="approved" headerText="Approved" [displayAsCheckBox]="true" textAlign="Center" width="110"></e-column><e-column field="designation" headerText="Designation" width="200"></e-column></e-columns></ejs-grid></div>
    <div [hidden]="!showTree"><ejs-treegrid #treeGrid [dataSource]="sampleData" childMapping="subtasks" [treeColumnIndex]="0" height="300" [allowPaging]="true" [pageSettings]="pageSettings"><e-columns><e-column field="taskName" headerText="Task Name" width="230"></e-column><e-column field="taskID" headerText="Task ID" width="100"></e-column><e-column field="startDate" headerText="Start Date" type="date" format="yMd" width="130"></e-column><e-column field="endDate" headerText="End Date" type="date" format="yMd" width="130"></e-column><e-column field="duration" headerText="Duration" textAlign="Right" width="100"></e-column><e-column field="progress" headerText="Progress" width="110"></e-column><e-column field="priority" headerText="Priority" width="120"></e-column><e-column field="approved" headerText="Approved" [displayAsCheckBox]="true" textAlign="Center" width="110"></e-column><e-column field="designation" headerText="Designation" width="200"></e-column></e-columns></ejs-treegrid></div>`
})
export class AppComponent {
    @ViewChild('grid') grid!: GridComponent;
    @ViewChild('treeGrid') treeGrid!: TreeGridComponent;
    showTree = false;
    pageSettings = { pageSize: 10 };
    sampleData: any[] = taskDataSource;
    get flatData(): any[] { return this.flattenTasks(this.sampleData); }
    flattenTasks(tasks: any[]): any[] { return tasks.flatMap(task => [task, ...(task.subtasks ? this.flattenTasks(task.subtasks) : [])]); }
    changeView(args: any) { this.showTree = args.checked; if (args.checked) this.treeGrid?.refresh(); else this.grid?.refresh(); }
}
