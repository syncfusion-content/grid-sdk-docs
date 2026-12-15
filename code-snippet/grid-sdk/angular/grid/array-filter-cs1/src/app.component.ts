import { Component, OnInit } from '@angular/core';
import {
  FilterService,
  PageService,
  GridModule,
} from '@syncfusion/ej2-angular-grids';
import { employeeData } from './datasource';

@Component({
  selector: 'app-root',
  template: `<ejs-grid [dataSource]='data' height='350' [allowFiltering]='true' [filterSettings]='filterSettings' [allowPaging]='true' [pageSettings]='pageSettings'>
        <e-columns>
          <e-column field='EmployeeID' headerText='Employee ID' textAlign='Right' width='130' isPrimaryKey='true'></e-column>
          <e-column field='Name' headerText='Name' width='170'></e-column>
          <e-column field='Role' headerText='Role' width='190'></e-column>
          <e-column field='Skills' headerText='Skills' width='260'></e-column>
          <e-column field='Departments' headerText='Departments' width='220'></e-column>
        </e-columns>
      </ejs-grid>`,
  providers: [FilterService, PageService],
  standalone: true,
  imports: [GridModule],
})
export class AppComponent implements OnInit {
  public data?: Object[];
  public filterSettings = { type: 'Excel' };
  public pageSettings = { pageSize: 8 };

  public ngOnInit(): void {
    this.data = employeeData;
  }
}
