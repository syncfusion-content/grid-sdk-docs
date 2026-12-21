public IActionResult Index()
{
    var data = TaskDetails.GetAllRecords();
    ViewBag.DataSource = data;
    ViewBag.FlatData = TaskDetails.Flatten(data);
    return View();
}
