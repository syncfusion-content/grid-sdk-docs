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

const deselectionGroups: number[][] = [
    [1, 3],
    [0, 2],
    [2, 4],
    [0, 5],
    [1, 6],
    [0, 7, 8],
    [1, 9, 10],
    [4, 7, 12],
    [2, 5, 6]
];

deselectionGroups.forEach((rowIndexes, index) => {
    const buttonId = `deselectRows${index + 1}`;
    const button = new Button({ content: `Deselect [${rowIndexes.join(', ')}]` }, `#${buttonId}`);
    button.element.onclick = () => {
        grid.selectionModule.deselectRows(rowIndexes);
    };
});
