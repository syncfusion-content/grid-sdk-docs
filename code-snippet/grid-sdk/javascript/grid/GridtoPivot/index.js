var virtualOrderData = [];

function createVirtualOrderData() {
    var names = ['Maria', 'Ana Trujillo', 'Antonio Moreno', 'Thomas Hardy', 'Christina Berglund'];
    var products = ['Chai', 'Chang', 'Aniseed Syrup', "Chef Anton's Cajun Seasoning", "Grandma's Boysenberry Spread"];
    var categories = ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals'];
    var paymentMethods = ['Card', 'Digital', 'Cash'];
    var orderStatuses = ['Ordered', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Canceled', 'Returned'];
    var priorities = ['Low', 'Medium', 'High', 'Critical'];
    var countries = ['USA', 'Canada', 'Mexico', 'UK', 'Germany', 'France'];

    for (var i = 1; i <= 100; i++) {
        var status = orderStatuses[(i * 3) % orderStatuses.length];
        var paymentStatus = (status === 'Delivered' || status === 'Shipped') ? 'Paid'
            : (status === 'Canceled' || status === 'Returned') ? 'Refunded' : 'Pending';
        var quantity = (i % 10) + 1;
        var unitPrice = 25 + (i % 500);
        virtualOrderData.push({
            OrderID: 'ORD-' + (1000 + i),
            CustomerName: names[i % names.length],
            OrderDate: new Date(2025, 0, i % 90 + 1),
            ProductName: products[i % products.length],
            Category: categories[i % categories.length],
            Quantity: quantity,
            TotalAmount: quantity * unitPrice,
            OrderStatus: status,
            PaymentStatus: paymentStatus,
            Priority: priorities[i % priorities.length],
            ShipCountry: countries[i % countries.length],
            PaymentMethod: paymentMethods[i % paymentMethods.length]
        });
    }
}

createVirtualOrderData();

ej.grids.Grid.Inject(ej.grids.Page, ej.grids.Sort, ej.grids.Filter, ej.grids.Group);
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
grid.appendTo('#Grid');

ej.pivotview.PivotView.Inject(ej.pivotview.GroupingBar, ej.pivotview.FieldList);
var pivotTable = new ej.pivotview.PivotView({
    dataSourceSettings: {
        dataSource: virtualOrderData,
        expandAll: false,
        rows: [{ name: 'Category' }, { name: 'ShipCountry' }],
        columns: [{ name: 'OrderStatus' }, { name: 'PaymentStatus' }, { name: 'Priority' }],
        values: [{ name: 'Quantity', caption: 'Units Sold' }, { name: 'TotalAmount', caption: 'Sales Amount' }],
        filters: [{ name: 'PaymentMethod' }],
        formatSettings: [{ name: 'TotalAmount', format: 'C2' }]
    },
    showGroupingBar: true,
    showFieldList: true,
    width: '100%',
    height: 500
});
pivotTable.appendTo('#PivotTable');

var gridContainer = document.getElementById('grid-container');
var pivotContainer = document.getElementById('pivot-container');
new ej.buttons.Switch({
    checked: false,
    change: function (args) {
        gridContainer.hidden = args.checked;
        pivotContainer.hidden = !args.checked;
        args.checked ? pivotTable.refresh() : grid.refresh();
    }
}).appendTo('#view-switch');
