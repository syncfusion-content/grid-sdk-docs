public IActionResult Index()
{
    ViewBag.dataSource = GetOrderData();
    return View();
}

private List<OrderData> GetOrderData()
{
    return new List<OrderData>
    {
        new OrderData { OrderID = 10248, CustomerID = "VINET", ShipCountry = "France", ShipCity = "Reims", Freight = 32.38, OrderDate = new DateTime(1996, 7, 3) },
        new OrderData { OrderID = 10249, CustomerID = "TOMSP", ShipCountry = "Germany", ShipCity = "Münster", Freight = 11.61, OrderDate = new DateTime(1996, 7, 4) },
        new OrderData { OrderID = 10250, CustomerID = "HANAR", ShipCountry = "Brazil", ShipCity = "Rio de Janeiro", Freight = 65.83, OrderDate = new DateTime(1996, 7, 7) },
        new OrderData { OrderID = 10251, CustomerID = "VICTE", ShipCountry = "France", ShipCity = "Lyon", Freight = 41.34, OrderDate = new DateTime(1996, 7, 7) },
        new OrderData { OrderID = 10252, CustomerID = "SUPRD", ShipCountry = "Belgium", ShipCity = "Charleroi", Freight = 51.3, OrderDate = new DateTime(1996, 7, 8) },
        new OrderData { OrderID = 10253, CustomerID = "HANAR", ShipCountry = "Brazil", ShipCity = "Rio de Janeiro", Freight = 58.17, OrderDate = new DateTime(1996, 7, 9) },
        new OrderData { OrderID = 10254, CustomerID = "CHOPS", ShipCountry = "Switzerland", ShipCity = "Bern", Freight = 22.98, OrderDate = new DateTime(1996, 7, 10) },
        new OrderData { OrderID = 10255, CustomerID = "RICSU", ShipCountry = "Switzerland", ShipCity = "Genève", Freight = 148.33, OrderDate = new DateTime(1996, 7, 11) },
        new OrderData { OrderID = 10256, CustomerID = "WELLI", ShipCountry = "Brazil", ShipCity = "Resende", Freight = 13.97, OrderDate = new DateTime(1996, 7, 14) },
        new OrderData { OrderID = 10257, CustomerID = "HILAA", ShipCountry = "Venezuela", ShipCity = "San Cristóbal", Freight = 81.91, OrderDate = new DateTime(1996, 7, 15) },
        new OrderData { OrderID = 10258, CustomerID = "ERNSH", ShipCountry = "Austria", ShipCity = "Graz", Freight = 140.51, OrderDate = new DateTime(1996, 7, 16) },
        new OrderData { OrderID = 10259, CustomerID = "CENTC", ShipCountry = "Mexico", ShipCity = "México D.F.", Freight = 3.25, OrderDate = new DateTime(1996, 7, 17) },
        new OrderData { OrderID = 10260, CustomerID = "OTTIK", ShipCountry = "Germany", ShipCity = "Köln", Freight = 55.09, OrderDate = new DateTime(1996, 7, 18) },
        new OrderData { OrderID = 10261, CustomerID = "QUEDE", ShipCountry = "Brazil", ShipCity = "Rio de Janeiro", Freight = 3.05, OrderDate = new DateTime(1996, 7, 18) },
        new OrderData { OrderID = 10262, CustomerID = "RATTC", ShipCountry = "USA", ShipCity = "Albuquerque", Freight = 48.29, OrderDate = new DateTime(1996, 7, 21) },
        new OrderData { OrderID = 10263, CustomerID = "ERNSH", ShipCountry = "USA", ShipCity = "Portland", Freight = 98.03, OrderDate = new DateTime(1996, 7, 22) }
    };
}

public class OrderData
{
    public int OrderID { get; set; }
    public string CustomerID { get; set; }
    public string ShipCountry { get; set; }
    public string ShipCity { get; set; }
    public double Freight { get; set; }
    public DateTime OrderDate { get; set; }
}
