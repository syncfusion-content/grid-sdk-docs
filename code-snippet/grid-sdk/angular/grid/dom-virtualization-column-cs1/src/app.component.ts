import { Component } from '@angular/core';
import { GridModule, SortService, FilterService, DomVirtualizationService } from '@syncfusion/ej2-angular-grids';
import { generateEmployees, employeeColumns } from './datasource';

@Component({
    imports: [GridModule],
    providers: [SortService, FilterService, DomVirtualizationService],
    standalone: true,
    selector: 'app-root',
    templateUrl: 'app.component.html',
    styleUrls: ['styles.css']
})
export class AppComponent {
    public data: Object[] = generateEmployees(100);
    public columns: Object[] = employeeColumns;
    public domVirtualizationSettings: Object = {
        virtualDomType: 'Column',
        columnBuffer: 5
    };
}
