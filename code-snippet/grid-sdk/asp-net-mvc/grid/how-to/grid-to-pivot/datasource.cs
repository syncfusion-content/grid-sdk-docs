public static class GridtoPivotDataSource
{
    public static IEnumerable<object> GetAllRecords()
    {
        string[] names = {
            "Maria", "Ana Trujillo", "Antonio Moreno", "Thomas Hardy", "Christina Berglund",
            "Hanna Moos", "Frederique Citeaux", "Martin Sommer", "Laurence Lebihan", "Elizabeth Lincoln",
            "Victoria Ashworth", "Patricio Simpson", "Francisco Chang", "Yang Wang", "Pedro Afonso",
            "Elizabeth Brown", "Sven Ottlieb", "Janine Labrune", "Ann Devon", "Roland Mendel",
            "Aria Cruz", "Diego Roel", "Martine Rance", "Maria Larsson", "Peter Franken",
            "Carine Schmitt", "Paolo Accorti", "Lino Rodriguez", "Eduardo Saavedra", "Jose Pedro Freyre",
            "Andre Fonseca", "Howard Snyder", "Manuel Pereira", "Mario Pontes", "Carlos Hernández",
            "Yoshi Latimer", "Patricia McKenna", "Helen Bennett", "Philip Cramer", "Daniel Tonini",
            "Annette Roulet", "Yoshi Tannamuri", "John Steel", "Renate Messner", "Jaime Yorres",
            "Carlos Gonzalez", "Felipe Izquierdo", "Fran Wilson", "Giovanni Rovelli", "Catherine Dewey",
            "Jean Fresnière", "Alexander Feuer", "Simon Crowther", "Yvonne Moncada", "Rene Phillips",
            "Henriette Pfalzheim", "Marie Bertrand", "Guillermo Fernandez", "Georg Pipps", "Isabel de Castro",
            "Bernardo Batista", "Lucia Carvalho", "Horst Kloss", "Sergio Gutierrez", "Paula Wilson",
            "Maurizio Moroni", "Janete Limeira", "Michael Holz", "Alejandra Camino", "Jonas Bergulfsen",
            "Jose Pavarotti", "Hari Kumar", "Jytte Petersen", "Dominique Perrier", "Art Braunschweiger",
            "Pascale Cartrain", "Liz Nixon", "Liu Wong", "Karin Josephs", "Miguel Angel Paolino",
            "Anabela Domingues", "Helvetius Nagy", "Palle Ibsen", "Mary Saveley", "Paul Henriot",
            "Rita Muller", "Pirkko Koskitalo", "Paula Parente", "Karl Jablonski", "Matti Karttunen",
            "Zbyszek Piestrzeniewicz"
        };
        string[] products = {
            "Chai", "Chang", "Aniseed Syrup", "Chef Anton's Cajun Seasoning",
            "Grandma's Boysenberry Spread", "Uncle Bob's Organic Dried Pears",
            "Mishi Kobe Niku", "Ikura", "Queso Cabrales", "Pavlova"
        };
        string[] categories = {
            "Beverages", "Condiments", "Confections", "Dairy Products",
            "Grains/Cereals", "Meat/Poultry", "Seafood"
        };
        string[] paymentMethods = { "Card", "Digital", "Cash" };
        string[] orderStatuses = { "Ordered", "Processing", "Packed", "Shipped", "Delivered", "Canceled", "Returned" };
        string[] priorities = { "Low", "Medium", "High", "Critical" };
        string[] cities = { "Seattle", "Austin", "Boston", "Chicago", "San Francisco", "New York" };
        string[] states = { "WA", "TX", "MA", "IL", "CA", "NY" };
        string[] countries = { "USA", "Canada", "Mexico", "UK", "Germany", "France" };
        string[] warehouses = { "WH-A", "WH-B", "WH-C", "WH-D" };
        string[] streets = { "Main St", "Market St", "1st Ave", "Broadway" };

        var productToCategory = new Dictionary<string, string>();
        for (int i = 0; i < products.Length; i++)
        {
            productToCategory[products[i]] = categories[i % categories.Length];
        }

        long seed = 123456789 % 2147483647;
        if (seed <= 0) seed += 2147483646;
        Func<double> rand = () =>
        {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646.0;
        };
        Func<int, int, int> randInt = (min, max) => (int)Math.Floor(rand() * (max - min + 1)) + min;
        Func<string[], string> randChoice = values => values[(int)Math.Floor(rand() * values.Length)];
        Func<double, double> roundToCents = value => Math.Floor(value * 100 + 0.5) / 100;

        Func<string[], List<string>, string> pickAvoidTriplet = (values, previousValues) =>
        {
            string value = randChoice(values);
            if (previousValues.Count >= 2 &&
                previousValues[previousValues.Count - 1] == previousValues[previousValues.Count - 2] &&
                previousValues[previousValues.Count - 1] == value)
            {
                var alternatives = new List<string>();
                foreach (string candidate in values)
                {
                    if (candidate != value) alternatives.Add(candidate);
                }
                if (alternatives.Count > 0) value = randChoice(alternatives.ToArray());
            }
            previousValues.Add(value);
            return value;
        };

        var previousPaymentMethods = new List<string>();
        var previousOrderStatuses = new List<string>();
        var previousPriorities = new List<string>();
        var records = new List<object>();
        DateTime baseDate = new DateTime(2025, 1, 1);

        for (int i = 1; i <= 100; i++)
        {
            int quantity = randInt(1, 10);
            double unitPrice = roundToCents(rand() * 500 + 5);
            int discountPct = randInt(0, 20);
            int taxPct = randInt(0, 18);
            double shippingFee = roundToCents(rand() * 20);

            double gross = quantity * unitPrice;
            double discount = gross * (discountPct / 100.0);
            double subtotal = gross - discount;
            double tax = subtotal * (taxPct / 100.0);
            double total = subtotal + tax + shippingFee;
            double roundedSubtotal = roundToCents(subtotal);
            double taxAmount = roundToCents(tax);
            double totalAmount = roundToCents(total);

            DateTime orderDate = baseDate.AddDays(-randInt(0, 90));
            DateTime shipDate = orderDate.AddDays(randInt(1, 14));
            int customerId = randInt(1000, 9999);
            string customerName = randChoice(names);
            string email = customerName.ToLower().Replace(" ", ".") + "@example.com";
            string paymentMethod = pickAvoidTriplet(paymentMethods, previousPaymentMethods);
            int rating = randInt(1, 5);
            string orderStatus = pickAvoidTriplet(orderStatuses, previousOrderStatuses);
            string priority = pickAvoidTriplet(priorities, previousPriorities);
            string productName = randChoice(products);
            string category = productToCategory[productName];
            string warehouse = randChoice(warehouses);
            int inventoryCount = randInt(0, 500);
            string phone = "+1-" + randInt(200, 999) + "-" + randInt(1000, 9999);
            string shipAddress = randInt(10, 999) + " " + randChoice(streets);
            string shipCity = randChoice(cities);
            string shipState = randChoice(states);
            string shipPostalCode = randInt(10000, 99999).ToString();
            string shipCountry = randChoice(countries);
            string productId = "PROD-" + randInt(10000, 99999);

            string paymentStatus = "Pending";
            if (orderStatus == "Delivered" || orderStatus == "Shipped")
            {
                paymentStatus = "Paid";
            }
            else if (orderStatus == "Canceled" || orderStatus == "Returned")
            {
                if (rating <= 1)
                {
                    paymentStatus = "Failed";
                }
                else
                {
                    paymentStatus = paymentMethod == "Cash" ? "Pending" : "Refunded";
                }
            }
            else if (orderStatus == "Packed")
            {
                paymentStatus = paymentMethod == "Cash" ? "Pending" : "Paid";
            }

            records.Add(new
            {
                OrderID = "ORD-" + (1000 + i),
                OrderDate = orderDate,
                ShipDate = shipDate,
                CustomerID = "CUS-" + customerId,
                CustomerName = customerName,
                Email = email,
                Phone = phone,
                ShipAddress = shipAddress,
                ShipCity = shipCity,
                ShipState = shipState,
                ShipPostalCode = shipPostalCode,
                ShipCountry = shipCountry,
                ProductID = productId,
                ProductName = productName,
                Category = category,
                Quantity = quantity,
                UnitPrice = unitPrice,
                Discount = discountPct,
                Tax = taxPct,
                SubTotal = roundedSubtotal,
                TaxAmount = taxAmount,
                ShipFee = shippingFee,
                TotalAmount = totalAmount,
                PaymentMethod = paymentMethod,
                PaymentStatus = paymentStatus,
                Warehouse = warehouse,
                InventoryCount = inventoryCount,
                Priority = priority,
                OrderStatus = orderStatus,
                Rating = rating
            });
        }

        return records;
    }
}
