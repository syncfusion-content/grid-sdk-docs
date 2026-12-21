import { data } from './datasource';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridComponent, GridModule, SelectionService, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';

@Component({
    imports: [GridModule, ButtonModule],
    providers: [SelectionService],
    standalone: true,
    selector: 'app-root',
    template: `<div style="padding: 10px 0px 20px 0px">
                <button ejs-button class="btn" (click)="deselectRows([1, 3])">Deselect [1, 3]</button>
                <button ejs-button class="btn" (click)="deselectRows([0, 2])">Deselect [0, 2]</button>
                <button ejs-button class="btn" (click)="deselectRows([2, 4])">Deselect [2, 4]</button>
                <button ejs-button class="btn" (click)="deselectRows([0, 5])">Deselect [0, 5]</button>
                <button ejs-button class="btn" (click)="deselectRows([1, 6])">Deselect [1, 6]</button>
                </div>
                <div style="padding: 10px 0px 20px 0px">
                <button ejs-button class="btn" (click)="deselectRows([0, 7, 8])">Deselect [0, 7, 8]</button>
                <button ejs-button class="btn" (click)="deselectRows([1, 9, 10])">Deselect [1, 9, 10]</button>
                <button ejs-button class="btn" (click)="deselectRows([4, 7, 12])">Deselect [4, 7, 12]</button>
                <button ejs-button class="btn" (click)="deselectRows([2, 5, 6])">Deselect [2, 5, 6]</button>
                </div>
                <div style="padding: 20px 0px 0px 0px">
                    <ejs-grid #grid [dataSource]='data' [selectionSettings]='selectionOptions'
                    (dataBound)='onDataBound()'>
                        <e-columns>
                            <e-column type="checkbox" width="50"></e-column>
                            <e-column field='OrderID' headerText='Order ID' textAlign='Right'
                            width=120></e-column>
                            <e-column field='CustomerID' headerText='Customer ID' width=120>
                            </e-column>
                            <e-column field='ShipCountry' headerText='Ship Country' width=130>
                            </e-column>
                            <e-column field='Freight' headerText='Freight' format= 'C2' 
                            width=100></e-column>
                        </e-columns>
                    </ejs-grid>
                </div>`
})
export class AppComponent implements OnInit {

    public data?: Object[];
    public selectionOptions?: SelectionSettingsModel;

    @ViewChild('grid')
    public grid?: GridComponent;

    private initialSelectionSet = false;

    ngOnInit(): void {
        this.data = data;
        this.selectionOptions = { mode: 'Row', type: 'Multiple', checkboxOnly: true };
    }

    onDataBound(): void {
        if (!this.initialSelectionSet && this.data) {
            this.initialSelectionSet = true;
            this.grid?.selectRows(this.data.map((_, index) => index));
        }
    }

    deselectRows(rowIndexes: number[]): void {
        this.grid?.selectionModule.deselectRows(rowIndexes);
    }
}
