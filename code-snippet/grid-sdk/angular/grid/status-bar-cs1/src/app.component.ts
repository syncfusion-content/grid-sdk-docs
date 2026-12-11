import { Component, ViewChild } from '@angular/core';
import { FilterService, StatusBarService, FilterSettingsModel, GridComponent, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
import { bookingData } from './datasource';

@Component({
  imports: [GridModule],
  providers: [FilterService, StatusBarService, SelectionService, SortService],
  standalone: true,
  selector: 'app-root',
  template: `
    <ejs-grid #grid [dataSource]='data' [enableStatusBar]='true' [statusBarSettings]='statusBarSettings'
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true'
      [allowSelection]='true' [selectionSettings]='selectionSettings' [dataBound]='onDataBound' height='320px'>
      <e-columns>
        <e-column type='checkbox' width='50'></e-column>
        <e-column field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey='true'></e-column>
        <e-column field='CustomerName' headerText='Customer Name' width='160'></e-column>
        <e-column field='PropertyArea' headerText='Property Area' width='140' clipMode='EllipsisWithTooltip'></e-column>
        <e-column field='BookingDate' headerText='Booking Date' width='140' format='yMd' textAlign='Right'></e-column>
        <e-column field='Location' headerText='Location' width='110'></e-column>
        <e-column field='PaymentAmount' headerText='Payment Amount' width='140' format='C2' textAlign='Right'></e-column>
        <e-column field='PaymentStatus' headerText='Payment Status' width='140'></e-column>
      </e-columns>
    </ejs-grid>
  `
})
export class AppComponent {
  @ViewChild('grid') public grid!: GridComponent;
  public data = bookingData;
  private isInitial = true;
  public filterSettings: FilterSettingsModel = {
    type: 'Excel',
    columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
  };
  public selectionSettings = { mode: 'Row', type: 'Multiple' };
  public statusBarSettings = {
    items: [
      { key: 'filteredTotalRows', type: 'TotalAndFilteredRowCount', position: 'Right' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
    ]
  };

  public onDataBound = (): void => {
    if (this.isInitial) {
      this.grid.selectRows([0, 2, 5]);
      this.isInitial = false;
    }
  };
}
