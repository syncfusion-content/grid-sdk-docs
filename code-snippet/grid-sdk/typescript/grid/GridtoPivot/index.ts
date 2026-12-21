import { Switch } from '@syncfusion/ej2-buttons';
import { Filter, Grid, Group, Page, Sort } from '@syncfusion/ej2-grids';
import { FieldList, GroupingBar, IDataSet, PivotView } from '@syncfusion/ej2-pivotview';
import { createVirtualOrderData, virtualOrderData } from './data';

createVirtualOrderData();

const gridContainer = document.getElementById('grid-container') as HTMLElement;
const pivotContainer = document.getElementById('pivot-container') as HTMLElement;

const grid = new Grid({
    dataSource: virtualOrderData,
    allowPaging: true,
    allowSorting: true,
    allowFiltering: true,
    allowGrouping: true,
    pageSettings: { pageSize: 10 },
    filterSettings: { type: 'Menu' },
    groupSettings: { columns: ['Category'] },
    height: 350,
    columns: [
        { field: 'OrderID', headerText: 'Order ID', width: 120, isPrimaryKey: true },
        { field: 'CustomerName', headerText: 'Customer Name', width: 160 },
        { field: 'OrderDate', headerText: 'Order Date', width: 130, format: 'yMd', type: 'date' },
        { field: 'ProductName', headerText: 'Product', width: 170 },
        { field: 'Category', headerText: 'Category', width: 140 },
        { field: 'Quantity', headerText: 'Quantity', width: 100, textAlign: 'Right' },
        { field: 'TotalAmount', headerText: 'Total Amount', width: 130, format: 'C2', textAlign: 'Right' },
        { field: 'OrderStatus', headerText: 'Status', width: 120 }
    ]
});

Grid.Inject(Page, Sort, Filter, Group);
grid.appendTo('#Grid');

const pivotTable = new PivotView({
    dataSourceSettings: {
        dataSource: virtualOrderData as IDataSet[],
        expandAll: false,
        rows: [{ name: 'Category' }, { name: 'ShipCountry' }],
        columns: [
            { name: 'OrderStatus' },
            { name: 'PaymentStatus' },
            { name: 'Priority' }
        ],
        values: [
            { name: 'Quantity', caption: 'Units Sold' },
            { name: 'TotalAmount', caption: 'Sales Amount' }
        ],
        filters: [{ name: 'PaymentMethod' }],
        formatSettings: [{ name: 'TotalAmount', format: 'C2' }]
    },
    showGroupingBar: true,
    showFieldList: true,
    width: '100%',
    height: 500
});

PivotView.Inject(GroupingBar, FieldList);
pivotTable.appendTo('#PivotTable');

const viewSwitch = new Switch({
    checked: false,
    change: (args) => {
        const showPivot = args.checked === true;
        gridContainer.hidden = showPivot;
        pivotContainer.hidden = !showPivot;

        if (showPivot) {
            pivotTable.refresh();
        } else {
            grid.refresh();
        }
    }
});

viewSwitch.appendTo('#view-switch');
