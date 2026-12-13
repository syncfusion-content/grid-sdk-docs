import { Component } from '@angular/core';
import { FilterService, StatusBarService, FilterSettingsModel, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
import { bookingData } from './datasource';

@Component({
  imports: [GridModule],
  providers: [FilterService, StatusBarService, SelectionService, SortService],
  standalone: true,
  selector: 'app-root',
  template: `
    <ejs-grid [dataSource]='data' [enableStatusBar]='true' [statusBarSettings]='statusBarSettings'
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true'
      [allowSelection]='true' [selectionSettings]='selectionSettings' height='320px'>
      <e-columns>
        <e-column field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey='true'></e-column>
        <e-column field='CustomerName' headerText='Customer Name' width='160'></e-column>
        <e-column field='PropertyArea' headerText='Property Area' width='140'></e-column>
        <e-column field='BookingDate' headerText='Booking Date' width='140' format='yMd' textAlign='Right'></e-column>
        <e-column field='Location' headerText='Location' width='140'></e-column>
        <e-column field='PaymentAmount' headerText='Payment Amount' width='140' format='C2' textAlign='Right'></e-column>
        <e-column field='PaymentStatus' headerText='Payment Status' width='140'></e-column>
      </e-columns>
    </ejs-grid>
  `
})
export class AppComponent {
  public data = bookingData;
  public filterSettings: FilterSettingsModel = { type: 'Excel' };
  public selectionSettings = { mode: 'Row', type: 'Multiple' };
  public statusBarValueFormatter = (params: { value: number }): string =>
    params.value.toLocaleString() + ' K';
  public statusBarSettings = {
    items: [
      {
        key: 'totalRows',
        type: 'TotalRowCount',
        position: 'Left',
        statusPanelParams: { valueFormatter: this.statusBarValueFormatter }
      },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Center' }
    ]
  };
}
