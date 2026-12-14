var countries = ['United States', 'Canada', 'Germany', 'France', 'Japan', 'Brazil', 'India', 'Australia'];
var cities = ['Seattle', 'Toronto', 'Berlin', 'Paris', 'Tokyo', 'Sao Paulo', 'Mumbai', 'Sydney'];
var products = ['Laptop', 'Monitor', 'Keyboard', 'Mouse', 'Headset', 'Webcam', 'Docking Station', 'Tablet'];
var categories = ['Computers', 'Displays', 'Peripherals', 'Audio', 'Accessories'];
var shipModes = ['Air', 'Ground', 'Sea', 'Express'];
var statuses = ['Delivered', 'Processing', 'Shipped', 'Cancelled'];
var reps = ['Anna', 'Ben', 'Chen', 'Diego', 'Elena', 'Farid'];

function generateOrders(count) {
    var rows = [];
    for (var i = 1; i <= count; i++) {
        var k = i % 8;
        var orderDate = new Date(2024, i % 12, 1 + (i % 28));
        rows.push({
            OrderID: 10000 + i,
            CustomerName: 'Customer ' + (1 + (i * 13) % 500),
            Country: countries[k],
            City: cities[k],
            ProductName: products[i % products.length],
            Category: categories[i % categories.length],
            Quantity: 1 + (i * 7) % 50,
            UnitPrice: 20 + (i * 37) % 980,
            Discount: (i % 5) * 5,
            Freight: 5 + (i * 3) % 60,
            ShipMode: shipModes[i % shipModes.length],
            OrderDate: orderDate,
            ShipDate: new Date(orderDate.getTime() + (1 + i % 9) * 86400000),
            Status: statuses[i % statuses.length],
            SalesRep: reps[i % reps.length],
            Warehouse: 'WH-' + (1 + i % 6)
        });
    }
    return rows;
}

var grid = new ej.grids.Grid({
    dataSource: generateOrders(5000),
    height: 450,
    enableDomVirtualization: true,
    domVirtualizationSettings: {
        virtualDomType: 'Column',
        columnBuffer: 5
    },
    allowSorting: true,
    allowFiltering: true,
    columns: [
        { field: 'OrderID', headerText: 'Order ID', width: 120, textAlign: 'Right', isPrimaryKey: true },
        { field: 'CustomerName', headerText: 'Customer', width: 180 },
        { field: 'Country', headerText: 'Country', width: 150 },
        { field: 'City', headerText: 'City', width: 150 },
        { field: 'ProductName', headerText: 'Product', width: 180 },
        { field: 'Category', headerText: 'Category', width: 150 },
        { field: 'Quantity', headerText: 'Quantity', width: 120, textAlign: 'Right', type: 'number' },
        { field: 'UnitPrice', headerText: 'Unit Price', width: 130, textAlign: 'Right', format: 'C2', type: 'number' },
        { field: 'Discount', headerText: 'Discount %', width: 120, textAlign: 'Right', type: 'number' },
        { field: 'Freight', headerText: 'Freight', width: 120, textAlign: 'Right', format: 'C2', type: 'number' },
        { field: 'ShipMode', headerText: 'Ship Mode', width: 140 },
        { field: 'OrderDate', headerText: 'Order Date', width: 150, format: 'yMd', type: 'date' },
        { field: 'ShipDate', headerText: 'Ship Date', width: 150, format: 'yMd', type: 'date' },
        { field: 'Status', headerText: 'Status', width: 140 },
        { field: 'SalesRep', headerText: 'Sales Rep', width: 150 },
        { field: 'Warehouse', headerText: 'Warehouse', width: 150 }
    ]
});

grid.appendTo('#Grid');
