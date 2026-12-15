import { Component, OnInit } from '@angular/core';
import {
  AdvancedFilterService,
  FilterService,
  QueryFilterService,
  ToolbarService,
  GridModule,
} from '@syncfusion/ej2-angular-grids';
import { ticketData } from './datasource';

@Component({
  selector: 'app-root',
  template: `<ejs-grid [dataSource]='data' height='350' [allowFiltering]='true' [allowAdvancedFiltering]='true' [allowQueryFilter]='true'
        [filterSettings]='filterSettings' [advancedFilterSettings]='advancedFilterSettings'>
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
  public advancedFilterSettings?: Object;

  public ngOnInit(): void {
    this.data = ticketData;
    this.advancedFilterSettings = {
      queryBuilderSettings: {
        rule: {
          condition: 'and',
          rules: [
            { field: 'Priority', label: 'Priority', type: 'string', operator: 'equal', value: 'High' },
            { field: 'Status', label: 'Status', type: 'string', operator: 'notequal', value: 'Done' },
          ],
        },
      },
    };
  }
}
