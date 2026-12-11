import { Component, OnInit } from '@angular/core';
import {
  AdvancedFilterService,
  QueryFilterService,
  ToolbarService,
  GridModule,
} from '@syncfusion/ej2-angular-grids';
import { data } from './datasource';

@Component({
  selector: 'app-root',
  template: `<ejs-grid [dataSource]='data' height='350' [allowFiltering]='true' [allowAdvancedFiltering]='true' [allowQueryFilter]='true'
        [advancedFilterSettings]='advancedFilterSettings'>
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
  public advancedFilterSettings?: Object;

  public ngOnInit(): void {
    this.data = data;
    this.advancedFilterSettings = {
      queryBuilderSettings: {
        rule: {
          condition: 'and',
          rules: [
            { field: 'Freight', label: 'Freight', type: 'number', operator: 'greaterthan', value: 50 },
            { field: 'ShipCountry', label: 'Ship Country', type: 'string', operator: 'equal', value: 'USA' },
          ],
        },
      },
    };
  }
}
