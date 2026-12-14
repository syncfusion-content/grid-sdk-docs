public class OrderData
{
    public int OrderID { get; set; }
    public string CustomerName { get; set; }
    public string Country { get; set; }
    public string City { get; set; }
    public string ProductName { get; set; }
    public string Category { get; set; }
    public int Quantity { get; set; }
    public double UnitPrice { get; set; }
    public int Discount { get; set; }
    public double Freight { get; set; }
    public string ShipMode { get; set; }
    public DateTime OrderDate { get; set; }
    public DateTime ShipDate { get; set; }
    public string Status { get; set; }
    public string SalesRep { get; set; }
    public string Warehouse { get; set; }
}

public IActionResult DomVirtualizationColumn()
{
    string[] countries = { "United States", "Canada", "Germany", "France", "Japan", "Brazil", "India", "Australia" };
    string[] cities = { "Seattle", "Toronto", "Berlin", "Paris", "Tokyo", "Sao Paulo", "Mumbai", "Sydney" };
    string[] products = { "Laptop", "Monitor", "Keyboard", "Mouse", "Headset", "Webcam", "Docking Station", "Tablet" };
    string[] categories = { "Computers", "Displays", "Peripherals", "Audio", "Accessories" };
    string[] shipModes = { "Air", "Ground", "Sea", "Express" };
    string[] statuses = { "Delivered", "Processing", "Shipped", "Cancelled" };
    string[] reps = { "Anna", "Ben", "Chen", "Diego", "Elena", "Farid" };

    var orders = new List<OrderData>();
    for (int i = 1; i <= 5000; i++)
    {
        int k = i % 8;
        var orderDate = new DateTime(2024, i % 12 + 1, 1 + i % 28);
        orders.Add(new OrderData
        {
            OrderID = 10000 + i,
            CustomerName = $"Customer {1 + (i * 13) % 500}",
            Country = countries[k],
            City = cities[k],
            ProductName = products[i % products.Length],
            Category = categories[i % categories.Length],
            Quantity = 1 + (i * 7) % 50,
            UnitPrice = 20 + (i * 37) % 980,
            Discount = (i % 5) * 5,
            Freight = 5 + (i * 3) % 60,
            ShipMode = shipModes[i % shipModes.Length],
            OrderDate = orderDate,
            ShipDate = orderDate.AddDays(1 + i % 9),
            Status = statuses[i % statuses.Length],
            SalesRep = reps[i % reps.Length],
            Warehouse = $"WH-{1 + i % 6}"
        });
    }

    ViewBag.datasource = orders;
    return View();
}
