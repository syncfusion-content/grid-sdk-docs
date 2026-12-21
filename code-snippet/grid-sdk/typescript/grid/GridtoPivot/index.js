createVirtualOrderData();

var gridContainer = document.getElementById('grid-container');
var pivotContainer = document.getElementById('pivot-container');

var grid = new ej.grids.Grid({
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

ej.grids.Grid.Inject(ej.grids.Page, ej.grids.Sort, ej.grids.Filter, ej.grids.Group);
grid.appendTo('#Grid');

var pivotTable = new ej.pivotview.PivotView({
    dataSourceSettings: {
        dataSource: virtualOrderData,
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

ej.pivotview.PivotView.Inject(ej.pivotview.GroupingBar, ej.pivotview.FieldList);
pivotTable.appendTo('#PivotTable');

var viewSwitch = new ej.buttons.Switch({
    checked: false,
    change: function (args) {
        var showPivot = args.checked === true;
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
