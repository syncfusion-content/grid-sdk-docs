public static class GridtoPivotDataSource
{
    public static IEnumerable<object> GetAllRecords()
    {
        string[] names = { "Maria", "Ana Trujillo", "Antonio Moreno", "Thomas Hardy", "Christina Berglund", "Hanna Moos", "Frederique Citeaux", "Martin Sommer", "Laurence Lebihan", "Elizabeth Lincoln", "Victoria Ashworth", "Patricio Simpson", "Francisco Chang", "Yang Wang", "Pedro Afonso", "Elizabeth Brown", "Sven Ottlieb", "Janine Labrune", "Ann Devon", "Roland Mendel", "Aria Cruz", "Diego Roel", "Martine Rance", "Maria Larsson", "Peter Franken", "Carine Schmitt", "Paolo Accorti", "Lino Rodriguez", "Eduardo Saavedra", "Jose Pedro Freyre", "Andre Fonseca", "Howard Snyder", "Manuel Pereira", "Mario Pontes", "Carlos Hernandez", "Yoshi Latimer", "Patricia McKenna", "Helen Bennett", "Philip Cramer", "Daniel Tonini", "Annette Roulet", "Yoshi Tannamuri", "John Steel", "Renate Messner", "Jaime Yorres", "Carlos Gonzalez", "Felipe Izquierdo", "Fran Wilson", "Giovanni Rovelli", "Catherine Dewey", "Jean Fresniere", "Alexander Feuer", "Simon Crowther", "Yvonne Moncada", "Rene Phillips", "Henriette Pfalzheim", "Marie Bertrand", "Guillermo Fernandez", "Georg Pipps", "Isabel de Castro", "Bernardo Batista", "Lucia Carvalho", "Horst Kloss", "Sergio Gutierrez", "Paula Wilson", "Maurizio Moroni", "Janete Limeira", "Michael Holz", "Alejandra Camino", "Jonas Bergulfsen", "Jose Pavarotti", "Hari Kumar", "Jytte Petersen", "Dominique Perrier", "Art Braunschweiger", "Pascale Cartrain", "Liz Nixon", "Liu Wong", "Karin Josephs", "Miguel Angel Paolino", "Anabela Domingues", "Helvetius Nagy", "Palle Ibsen", "Mary Saveley", "Paul Henriot", "Rita Muller", "Pirkko Koskitalo", "Paula Parente", "Karl Jablonski", "Matti Karttunen", "Zbyszek Piestrzeniewicz" };
        string[] products = { "Chai", "Chang", "Aniseed Syrup", "Chef Anton's Cajun Seasoning", "Grandma's Boysenberry Spread", "Uncle Bob's Organic Dried Pears", "Mishi Kobe Niku", "Ikura", "Queso Cabrales", "Pavlova" };
        string[] categories = { "Beverages", "Condiments", "Confections", "Dairy Products", "Grains/Cereals", "Meat/Poultry", "Seafood" };
        string[] methods = { "Card", "Digital", "Cash" };
        string[] statuses = { "Ordered", "Processing", "Packed", "Shipped", "Delivered", "Canceled", "Returned" };
        string[] priorities = { "Low", "Medium", "High", "Critical" };
        string[] cities = { "Seattle", "Austin", "Boston", "Chicago", "San Francisco", "New York" };
        string[] states = { "WA", "TX", "MA", "IL", "CA", "NY" };
        string[] countries = { "USA", "Canada", "Mexico", "UK", "Germany", "France" };
        string[] warehouses = { "WH-A", "WH-B", "WH-C", "WH-D" };
        string[] streets = { "Main St", "Market St", "1st Ave", "Broadway" };
        var productCategory = new Dictionary<string, string>();
        for (int k = 0; k < products.Length; k++) productCategory[products[k]] = categories[k % categories.Length];
        long t = 123456789 % 2147483647;
        if (t <= 0) t += 2147483646;
        Func<double> rand = () => { t = (t * 16807) % 2147483647; return (t - 1) / 2147483646.0; };
        Func<int, int, int> randInt = (min, max) => (int)Math.Floor(rand() * (max - min + 1)) + min;
        Func<string[], string> randChoice = arr => arr[(int)Math.Floor(rand() * arr.Length)];
        var records = new List<object>();
        var baseTime = new DateTime(2025, 1, 1);
        for (int i = 1; i <= 100; i++)
        {
            int qty = randInt(1, 10);
            double unitPrice = Math.Round((rand() * 500 + 5) * 100) / 100;
            int discountPct = randInt(0, 20);
            int taxPct = randInt(0, 18);
            double shippingFee = Math.Round(rand() * 20 * 100) / 100;
            double gross = qty * unitPrice;
            double discount = gross * discountPct / 100;
            double subtotal = gross - discount;
            double tax = subtotal * taxPct / 100;
            double total = subtotal + tax + shippingFee;
            DateTime orderDate = baseTime.AddDays(-randInt(0, 90));
            DateTime shippedDate = orderDate.AddDays(randInt(1, 14));
            string custName = randChoice(names);
            string paymentMethod = randChoice(methods);
            int rating = randInt(1, 5);
            string orderStatus = randChoice(statuses);
            string priority = randChoice(priorities);
            string productName = randChoice(products);
            string category = productCategory.ContainsKey(productName) ? productCategory[productName] : randChoice(categories);
            string paymentStatus = "Pending";
            if (orderStatus == "Delivered" || orderStatus == "Shipped") paymentStatus = "Paid";
            else if (orderStatus == "Canceled" || orderStatus == "Returned") paymentStatus = rating <= 1 ? "Failed" : (paymentMethod == "Cash" ? "Pending" : "Refunded");
            else if (orderStatus == "Packed") paymentStatus = paymentMethod == "Cash" ? "Pending" : "Paid";
            records.Add(new { OrderID = "ORD-" + (1000 + i), OrderDate = orderDate, ShipDate = shippedDate, CustomerID = "CUS-" + randInt(1000, 9999), CustomerName = custName, Email = custName.ToLower().Replace(" ", ".") + "@example.com", Phone = "+1-" + randInt(200, 999) + "-" + randInt(1000, 9999), ShipAddress = randInt(10, 999) + " " + randChoice(streets), ShipCity = randChoice(cities), ShipState = randChoice(states), ShipPostalCode = randInt(10000, 99999).ToString(), ShipCountry = randChoice(countries), ProductID = "PROD-" + randInt(10000, 99999), ProductName = productName, Category = category, Quantity = qty, UnitPrice = unitPrice, Discount = discountPct, Tax = taxPct, SubTotal = Math.Round(subtotal * 100) / 100, TaxAmount = Math.Round(tax * 100) / 100, ShipFee = shippingFee, TotalAmount = Math.Round(total * 100) / 100, PaymentMethod = paymentMethod, PaymentStatus = paymentStatus, Warehouse = randChoice(warehouses), InventoryCount = randInt(0, 500), Priority = priority, OrderStatus = orderStatus, Rating = rating });
        }
        return records;
    }
}
