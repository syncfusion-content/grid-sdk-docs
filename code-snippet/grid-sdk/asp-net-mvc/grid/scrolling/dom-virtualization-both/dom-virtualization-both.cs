public ActionResult Index()
{
    ViewBag.dataSource = GenerateData(100000, 50);
    return View();
}

private List<ExpandoObject> GenerateData(int rowCount, int columnCount)
{
    var names = new[] { "Alice", "Brian", "Chloe", "David", "Emma", "Frank", "Grace", "Henry", "Isla", "Jack" };
    var data = new List<ExpandoObject>(rowCount);
    for (int i = 0; i < rowCount; i++)
    {
        IDictionary<string, object> row = new ExpandoObject();
        row["ID"] = i + 1;
        row["Name"] = names[i % names.Length] + " " + (i + 1);
        row["OrderDate"] = new DateTime(2024, 1, 1).AddDays(i % 365);
        for (int c = 4; c <= columnCount; c++)
        {
            row["Field" + c] = (i * c) % 1000;
        }
        data.Add((ExpandoObject)row);
    }
    return data;
}
