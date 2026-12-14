import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridModule, DomVirtualizationService } from '@syncfusion/ej2-angular-grids';
import { data, columnDefinitions, ColumnDefinition } from './datasource';

@Component({
    imports: [GridModule, CommonModule],
    providers: [DomVirtualizationService],
    standalone: true,
    selector: 'app-root',
    templateUrl: 'app.component.html',
    styleUrls: ['styles.css']
})
export class AppComponent implements OnInit {
    public data?: Object[];
    public columns?: ColumnDefinition[];
    public domVirtualizationSettings?: Object;

    public ngOnInit(): void {
        this.data = data;
        this.columns = columnDefinitions;
        this.domVirtualizationSettings = {
            virtualDomType: 'Both',
            rowBuffer: 5,
            columnBuffer: 5
        };
    }
}
