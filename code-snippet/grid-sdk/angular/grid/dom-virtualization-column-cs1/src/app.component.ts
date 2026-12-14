import { Component } from '@angular/core';
import { GridModule, SortService, FilterService, DomVirtualizationService } from '@syncfusion/ej2-angular-grids';
import { generateOrders, orderColumns } from './datasource';

@Component({
    imports: [GridModule],
    providers: [SortService, FilterService, DomVirtualizationService],
    standalone: true,
    selector: 'app-root',
    templateUrl: 'app.component.html',
    styleUrls: ['styles.css']
})
export class AppComponent {
    public data: Object[] = generateOrders(5000);
    public columns: Object[] = orderColumns;
    public domVirtualizationSettings: Object = {
        virtualDomType: 'Column',
        columnBuffer: 5
    };
}
