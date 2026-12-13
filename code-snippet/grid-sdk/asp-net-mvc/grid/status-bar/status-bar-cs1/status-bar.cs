 public IActionResult Index()
 {
  var customerNames = new[]
  {
   "John Miller",
   "Emily Clark",
   "Michael Scott",
   "Sophia Adams",
   "David Johnson",
   "Olivia Brown",
   "James Wilson",
   "Ava Martinez",
   "William Taylor",
   "Mia Anderson",
   "Daniel Thomas",
   "Charlotte White",
   "Matthew Harris",
   "Amelia Martin",
   "Christopher Lee",
   "Harper Walker",
   "Joshua Hall",
   "Evelyn Allen",
   "Andrew Young",
   "Abigail King"
  };
  var propertyAreas = new[]
  {
   "Grand Canyon Estate",
   "Niagara Falls Ridge",
   "Lake District Meadows",
   "Sydney Coastal Plains",
   "Bavarian Highlands",
   "Provence Fields",
   "Barcelona Coastline",
   "Tuscany Vineyards",
   "Amsterdam Canal View",
   "Stockholm Archipelago",
   "Oslo Fjord Lands",
   "Swiss Alps Valley",
   "Vienna Countryside",
   "Brussels Green Zone",
   "Copenhagen Harbor Side",
   "Helsinki Forest Edge",
   "Dublin Countryside",
   "Queenstown Hills",
   "Mount Fuji Base Lands",
   "Jeju Island Estates"
  };
  var locations = new[]
  {
   "USA",
   "Canada",
   "UK",
   "Australia",
   "Germany",
   "France",
   "Spain",
   "Italy",
   "Netherlands",
   "Sweden",
   "Norway",
   "Switzerland",
   "Austria",
   "Belgium",
   "Denmark",
   "Finland",
   "Ireland",
   "New Zealand",
   "Japan",
   "South Korea"
  };
  var paymentStatuses = new[] { "Paid", "Pending", "Failed" };
  var random = new System.Random();
  var bookingData = new object[300];
  for (var i = 0; i < bookingData.Length; i++)
  {
   bookingData[i] = new
   {
    BookingID = "BK" + (1001 + i),
    CustomerName = customerNames[i % 20],
    PropertyArea = propertyAreas[i % 20],
    Location = locations[i % 20],
    BookingDate = new System.DateTime(2025 + random.Next(2), random.Next(1, 13), random.Next(1, 29)),
    PaymentStatus = paymentStatuses[i % 3],
    PaymentAmount = 250 + ((i * 17) % 450),
    CustomerRating = System.Math.Round(3.5 + ((i * 7) % 15) * 0.1, 1)
   };
  }
  ViewBag.datasource = bookingData;
  return View();
 }
