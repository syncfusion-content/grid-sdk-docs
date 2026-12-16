public IActionResult Index()
{
    var tree = TreeData.GetDefaultData();
    ViewBag.datasource = tree;
    ViewBag.dropdata = new List<object>()
    {
        new { text = "Self", value = "self" },
        new { text = "Hierarchy", value = "hierarchy" },
        new { text = "Filtered Hierarchy", value = "filteredHierarchy" }
    };
    return View();
}
