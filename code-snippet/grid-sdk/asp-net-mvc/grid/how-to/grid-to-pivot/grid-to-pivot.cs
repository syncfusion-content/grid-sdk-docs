public ActionResult Index()
{
    ViewBag.DataSource = GridtoPivotDataSource.GetAllRecords();
    return View();
}
