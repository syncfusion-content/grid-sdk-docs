import { Grid, Selection } from '@syncfusion/ej2-grids';
import { Button } from '@syncfusion/ej2-buttons';
import { data } from './datasource';

Grid.Inject(Selection);

let grid: Grid;
let initialSelectionSet = false;

grid = new Grid({
    dataSource: data,
    selectionSettings: { type: 'Multiple', mode: 'Row', checkboxOnly: true },
    dataBound: function () {
        if (!initialSelectionSet) {
            initialSelectionSet = true;
            grid.selectRows(data.map((_, index) => index));
        }
    },
    columns: [
        { type: 'checkbox', width: 50 },
        { field: 'OrderID', headerText: 'Order ID', width: 120, textAlign: 'Right' },
        { field: 'CustomerID', headerText: 'Customer ID', width: 120 },
        { field: 'ShipCountry', headerText: 'Ship Country', width: 130 },
        { field: 'Freight', headerText: 'Freight', width: 120, format: 'C2' }
    ]
});

grid.appendTo('#Grid');

const button = new Button({ content: 'Deselect Row' }, '#button');
const rowIndexInput = document.getElementById('rowIndex') as HTMLInputElement;
button.element.onclick = () => {
    const rowIndex = Number(rowIndexInput.value);
    if (rowIndexInput.value.trim() !== '' && Number.isInteger(rowIndex) && rowIndex >= 0 && rowIndex < data.length) {
        grid.selectionModule.deselectRow(rowIndex);
    }
};
