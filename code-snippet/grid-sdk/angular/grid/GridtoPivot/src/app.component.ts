import { Component, ViewChild } from '@angular/core';
import { GridModule, GridComponent, PageService, SortService, FilterService, GroupService } from '@syncfusion/ej2-angular-grids';
import { PivotViewModule, PivotViewComponent, FieldListService, GroupingBarService } from '@syncfusion/ej2-angular-pivotview';
import { SwitchModule } from '@syncfusion/ej2-angular-buttons';

@Component({
    imports: [GridModule, PivotViewModule, SwitchModule],
    providers: [PageService, SortService, FilterService, GroupService, FieldListService, GroupingBarService],
    standalone: true,
    selector: 'app-root',
    template: `<h2>Data Grid / Pivot Table Sample</h2><div><label>Show Pivot Table</label><ejs-switch [checked]="showPivot" (change)="changeView($event)"></ejs-switch></div>
    <div [hidden]="showPivot"><h3>Data Grid</h3><ejs-grid #grid [dataSource]="virtualOrderData" [allowPaging]="true" [allowSorting]="true" [allowFiltering]="true" [allowGrouping]="true" [pageSettings]="pageSettings" [filterSettings]="filterSettings" [groupSettings]="groupSettings" height="350">
      <e-columns><e-column field="OrderID" headerText="Order ID" width="120" isPrimaryKey="true"></e-column><e-column field="CustomerName" headerText="Customer Name" width="160"></e-column><e-column field="OrderDate" headerText="Order Date" width="130" format="yMd" type="date"></e-column><e-column field="ProductName" headerText="Product" width="170"></e-column><e-column field="Category" headerText="Category" width="140"></e-column><e-column field="Quantity" headerText="Quantity" width="100" textAlign="Right"></e-column><e-column field="TotalAmount" headerText="Total Amount" width="130" format="C2" textAlign="Right"></e-column><e-column field="OrderStatus" headerText="Status" width="120"></e-column></e-columns>
    </ejs-grid></div>
    <div [hidden]="!showPivot"><h3>Pivot Table</h3><ejs-pivotview #pivot [dataSourceSettings]="pivotData" [showGroupingBar]="true" [showFieldList]="true" width="100%" height="500"></ejs-pivotview></div>`
})
export class AppComponent {
    @ViewChild('grid') grid!: GridComponent;
    @ViewChild('pivot') pivot!: PivotViewComponent;
    showPivot = false;
    pageSettings = { pageSize: 10 };
    filterSettings = { type: 'Menu' };
    groupSettings = { columns: ['Category'] };
    virtualOrderData: any[] = Array.from({ length: 100 }, (_, index) => {
        const i = index + 1;
        const status = ['Ordered', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Canceled', 'Returned'][(i * 3) % 7];
        return { OrderID: `ORD-${1000 + i}`, CustomerName: ['Maria', 'Ana Trujillo', 'Antonio Moreno', 'Thomas Hardy', 'Christina Berglund'][i % 5], OrderDate: new Date(2025, 0, i % 90 + 1), ProductName: ['Chai', 'Chang', 'Aniseed Syrup', "Chef Anton's Cajun Seasoning", "Grandma's Boysenberry Spread"][i % 5], Category: ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals'][i % 5], Quantity: i % 10 + 1, TotalAmount: (i % 10 + 1) * (25 + i % 500), OrderStatus: status, PaymentStatus: status === 'Delivered' || status === 'Shipped' ? 'Paid' : 'Pending', Priority: ['Low', 'Medium', 'High', 'Critical'][i % 4], ShipCountry: ['USA', 'Canada', 'Mexico', 'UK', 'Germany', 'France'][i % 6], PaymentMethod: ['Card', 'Digital', 'Cash'][i % 3] };
    });
    pivotData: any = {};
    ngOnInit() {
        this.pivotData = { dataSource: this.virtualOrderData, expandAll: false, rows: [{ name: 'Category' }, { name: 'ShipCountry' }], columns: [{ name: 'OrderStatus' }, { name: 'PaymentStatus' }, { name: 'Priority' }], values: [{ name: 'Quantity', caption: 'Units Sold' }, { name: 'TotalAmount', caption: 'Sales Amount' }], filters: [{ name: 'PaymentMethod' }], formatSettings: [{ name: 'TotalAmount', format: 'C2' }] };
    }
    changeView(args: any) { this.showPivot = args.checked; if (args.checked) this.pivot?.refresh(); else this.grid?.refresh(); }
}
