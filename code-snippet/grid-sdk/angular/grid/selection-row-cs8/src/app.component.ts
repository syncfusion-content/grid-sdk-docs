import { data } from './datasource';
import { Component, OnInit } from '@angular/core';
import { GridModule, PageService, SelectionService, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';

@Component({
    imports: [GridModule],
    providers: [PageService, SelectionService],
    standalone: true,
    selector: 'app-root',
    template: `<div style="padding: 20px 0px 0px 0px">
                </div>
                <div style="padding: 20px 0px 0px 0px">
                    <ejs-grid [dataSource]='data' allowPaging=true allowSelection=true [isRowNonDeselectable]='isRowNonDeselectable'
                    [selectionSettings]='selectionOptions' height='315'>
                        <e-columns>
                            <e-column type='checkbox' width=50></e-column>
                            <e-column field='OrderID' headerText='Order ID' textAlign='Right'
                            width=120 isPrimaryKey=true></e-column>
                            <e-column field='CustomerID' headerText='Customer ID' textAlign='Right' width=150>
                            </e-column>
                            <e-column field='ShipCountry' headerText='Ship Country' textAlign='Right' width=150>
                            </e-column>
                            <e-column field='Freight' headerText='Freight' textAlign='Right' format='C2'
                            width=100></e-column>
                        </e-columns>
                    </ejs-grid>
                </div>`
})
export class AppComponent implements OnInit {

    public data?: Object[];
    public selectionOptions?: SelectionSettingsModel;
    public isRowNonDeselectable?: Function;

    ngOnInit(): void {
        this.data = data;
        this.selectionOptions = {
            mode: 'Row',
            type: 'Multiple'
        };
        this.isRowNonDeselectable = function (data: Object) {
            if ((<{ ShipCountry?: string }>data).ShipCountry === 'France') {
                return true;
            }
            return false;
        };
    }
}
