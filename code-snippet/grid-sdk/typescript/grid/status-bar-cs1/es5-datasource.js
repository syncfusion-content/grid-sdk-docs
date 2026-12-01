var customerNames = [
  'John Miller',
  'Emily Clark',
  'Michael Scott',
  'Sophia Adams',
  'David Johnson',
  'Olivia Brown',
  'James Wilson',
  'Ava Martinez',
  'William Taylor',
  'Mia Anderson',
  'Daniel Thomas',
  'Charlotte White',
  'Matthew Harris',
  'Amelia Martin',
  'Christopher Lee',
  'Harper Walker',
  'Joshua Hall',
  'Evelyn Allen',
  'Andrew Young',
  'Abigail King'
];
var propertyAreas = [
  'Grand Canyon Estate',
  'Niagara Falls Ridge',
  'Lake District Meadows',
  'Sydney Coastal Plains',
  'Bavarian Highlands',
  'Provence Fields',
  'Barcelona Coastline',
  'Tuscany Vineyards',
  'Amsterdam Canal View',
  'Stockholm Archipelago',
  'Oslo Fjord Lands',
  'Swiss Alps Valley',
  'Vienna Countryside',
  'Brussels Green Zone',
  'Copenhagen Harbor Side',
  'Helsinki Forest Edge',
  'Dublin Countryside',
  'Queenstown Hills',
  'Mount Fuji Base Lands',
  'Jeju Island Estates'
];
var locations = [
  'USA',
  'Canada',
  'UK',
  'Australia',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Netherlands',
  'Sweden',
  'Norway',
  'Switzerland',
  'Austria',
  'Belgium',
  'Denmark',
  'Finland',
  'Ireland',
  'New Zealand',
  'Japan',
  'South Korea'
];
var data = [];
for (var i = 0; i < 300; i++) {
    data.push({
        BookingID: 'BK' + (1001 + i),
        CustomerName: customerNames[i % 20],
        PropertyArea: propertyAreas[i % 20],
        Location: locations[i % 20],
        BookingDate: new Date(2025 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        PaymentStatus: ['Paid', 'Pending', 'Failed'][i % 3],
        PaymentAmount: 250 + ((i * 17) % 450),
        CustomerRating: Number((3.5 + ((i * 7) % 15) * 0.1).toFixed(1))
    });
}
