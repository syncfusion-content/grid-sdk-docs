import { Component, OnInit, ViewChild } from '@angular/core';
import {
  AdvancedFilterService,
  QueryFilterService,
  ToolbarService,
  GridComponent,
  GridModule,
} from '@syncfusion/ej2-angular-grids';
import { data } from './datasource';

@Component({
  selector: 'app-root',
  template: `<div style="margin-bottom: 10px;">
        <button class="e-btn" (click)="applyQuery()">Apply query</button>
        <button class="e-btn" (click)="getQuery()">Get query</button>
        <button class="e-btn" (click)="openDialog()">Open Advanced Filter</button>
      </div>
      <div style="margin-bottom: 10px; font-weight: 500;">Active query: {{ queryResult }}</div>
      <ejs-grid #grid [dataSource]='data' height='350' [allowFiltering]='true' [allowAdvancedFiltering]='true' [allowQueryFilter]='true'>
        <e-columns>
          <e-column field='OrderID' headerText='Order ID' textAlign='Right' width='120' isPrimaryKey='true'></e-column>
          <e-column field='CustomerID' headerText='Customer ID' width='140'></e-column>
          <e-column field='ShipCountry' headerText='Ship Country' width='150'></e-column>
          <e-column field='ShipCity' headerText='Ship City' width='150'></e-column>
          <e-column field='Freight' headerText='Freight' format='C2' textAlign='Right' width='120'></e-column>
          <e-column field='OrderDate' headerText='Order Date' format='yMd' textAlign='Right' width='140'></e-column>
        </e-columns>
      </ejs-grid>`,
  providers: [ToolbarService, AdvancedFilterService, QueryFilterService],
  standalone: true,
  imports: [GridModule],
})
export class AppComponent implements OnInit {
  public data?: Object[];
  public queryResult: string = '';

  @ViewChild('grid') public grid?: GridComponent;

  public ngOnInit(): void {
    this.data = data;
  }

  public applyQuery(): void {
    this.grid?.applyQueryFilter('[Freight] > 50 AND [ShipCountry] = "USA"');
  }

  public getQuery(): void {
    const query: string = this.grid?.getQueryFilter() as string;
    this.queryResult = query || 'No query applied';
  }

  public openDialog(): void {
    this.grid?.openAdvancedFilterDialog();
  }
}
