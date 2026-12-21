public IActionResult Index()
{
    ViewBag.DataSource = GridtoPivotDataSource.GetAllRecords();
    return View();
}
