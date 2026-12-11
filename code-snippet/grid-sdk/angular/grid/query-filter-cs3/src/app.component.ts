import { Component, OnInit, ViewChild } from '@angular/core';
import {
  AdvancedFilterService,
  FilterService,
  QueryFilterService,
  ToolbarService,
  GridComponent,
  GridModule,
} from '@syncfusion/ej2-angular-grids';
import { ticketData } from './datasource';

@Component({
  selector: 'app-root',
  template: `<div style="margin-bottom: 10px;">
        <button class="e-btn" (click)="applyQuery()">Apply query</button>
        <button class="e-btn" (click)="getQuery()">Get query</button>
        <button class="e-btn" (click)="openDialog()">Open Advanced Filter</button>
      </div>
      <div style="margin-bottom: 10px; font-weight: 500;">Active query: {{ queryResult }}</div>
      <ejs-grid #grid [dataSource]='data' height='350' [allowFiltering]='true' [filterSettings]='filterSettings' [allowAdvancedFiltering]='true' [allowQueryFilter]='true'>
        <e-columns>
          <e-column field='TicketID' headerText='Ticket ID' textAlign='Right' width='120' isPrimaryKey='true'></e-column>
          <e-column field='Title' width='260'></e-column>
          <e-column field='Assignee' width='150'></e-column>
          <e-column field='Priority' width='130'></e-column>
          <e-column field='Status' width='130'></e-column>
          <e-column field='EstimatedHours' headerText='Estimated Hours' textAlign='Right' width='150'></e-column>
          <e-column field='DueDate' headerText='Due Date' format='yMd' textAlign='Right' width='140'></e-column>
        </e-columns>
      </ejs-grid>`,
  providers: [ToolbarService, FilterService, AdvancedFilterService, QueryFilterService],
  standalone: true,
  imports: [GridModule],
})
export class AppComponent implements OnInit {
  public data?: Object[];
  public filterSettings = { type: 'Excel' };
  public queryResult: string = '';

  @ViewChild('grid') public grid?: GridComponent;

  public ngOnInit(): void {
    this.data = ticketData;
  }

  public applyQuery(): void {
    this.grid?.applyQueryFilter('[Priority] = "High" AND [Status] != "Done"');
  }

  public getQuery(): void {
    const query: string = this.grid?.getQueryFilter() as string;
    this.queryResult = query || 'No query applied';
  }

  public openDialog(): void {
    this.grid?.openAdvancedFilterDialog();
  }
}
