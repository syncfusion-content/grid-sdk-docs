import { data } from './datasource';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridComponent, GridModule, SelectionService, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';

@Component({
    imports: [GridModule, ButtonModule],
    providers: [SelectionService],
    standalone: true,
    selector: 'app-root',
    template: `<div style="padding: 20px 0px 0px 0px">
                <label for="rowIndex">Enter the row index:</label>
                <input id="rowIndex" #rowIndex type="number" min="0" value="0" required>
                <button ejs-button id="button" (click)='deselectRow(rowIndex.value)'>Deselect Row</button>
                </div>
                <div style="padding: 20px 0px 0px 0px">
                    <ejs-grid #grid [dataSource]='data' [selectionSettings]='selectionOptions'
                    (dataBound)='onDataBound()'>
                        <e-columns>
                            <e-column type="checkbox" width="50"></e-column>
                            <e-column field='OrderID' headerText='Order ID' textAlign='Right'
                            width=120 isPrimaryKey=true></e-column>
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
        this.selectionOptions = { mode: 'Row', type: 'Multiple' };
    }

    onDataBound(): void {
        if (!this.initialSelectionSet && this.data) {
            this.initialSelectionSet = true;
            this.grid?.selectRows(this.data.map((_, index) => index));
        }
    }

    deselectRow(index: string): void {
        const rowIndex = Number(index);
        if (index.trim() !== '' && Number.isInteger(rowIndex) && rowIndex >= 0 && rowIndex < (this.data?.length ?? 0)) {
            this.grid?.selectionModule.deselectRow(rowIndex);
        }
    }
}
