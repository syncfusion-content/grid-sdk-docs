import { Component, ViewChild } from '@angular/core';
import { FilterService, StatusBarService, FilterSettingsModel, GridComponent, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
import { bookingRecords } from './datasource';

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
        <e-column field='GuestName' headerText='Name' width='130'></e-column>
        <e-column field='CheckInDate' headerText='Check In' width='130' format='yMd' textAlign='Right'></e-column>
        <e-column field='CheckOutDate' headerText='Check Out' width='140' format='yMd' textAlign='Right'></e-column>
        <e-column field='RoomType' headerText='Room Type' width='130'></e-column>
        <e-column field='PaymentStatus' headerText='Payment Status' width='140'></e-column>
      </e-columns>
    </ejs-grid>
  `
})
export class AppComponent {
  @ViewChild('grid') public grid!: GridComponent;
  public data = bookingRecords;
  private isInitial = true;
  public filterSettings: FilterSettingsModel = {
    type: 'Excel',
    columns: [{ field: 'RoomType', operator: 'equal', value: 'Suite' }]
  };
  public selectionSettings = { mode: 'Row', type: 'Multiple' };
  public statusBarSettings = {
    items: [
      { key: 'totalRows', type: 'TotalRowCount', position: 'Left' },
      { key: 'filteredRows', type: 'FilteredRowCount', position: 'Center' },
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
