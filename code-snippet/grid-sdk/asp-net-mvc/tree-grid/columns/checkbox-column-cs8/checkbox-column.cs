public IActionResult Index()
{
    ViewBag.datasource = TreeGridItems.GetDefaultData();
    ViewBag.modes = new List<object>
    {
        new { text = "Self", value = "self" },
        new { text = "Hierarchy", value = "hierarchy" },
        new { text = "Filtered Hierarchy", value = "filteredHierarchy" }
    };
    return View();
}

public class TreeGridItems
{
    public TreeGridItems() { }
    public int TaskId { get; set; }
    public string TaskName { get; set; }
    public string Assignee { get; set; }
    public string Designation { get; set; }
    public string Priority { get; set; }
    public string Status { get; set; }
    public string Progress { get; set; }
    public List<TreeGridItems> Children { get; set; }

    public static List<TreeGridItems> GetDefaultData()
    {
        return new List<TreeGridItems>
        {
            new TreeGridItems
            {
                TaskId = 1, TaskName = "Project Planning", Assignee = "Emma Wilson", Designation = "Project Manager",
                Priority = "High", Status = "In Progress", Progress = "85%",
                Children = new List<TreeGridItems>
                {
                    new TreeGridItems
                    {
                        TaskId = 2, TaskName = "Requirements Discovery", Assignee = "David Brown", Designation = "Team Lead",
                        Priority = "High", Status = "In Progress", Progress = "90%",
                        Children = new List<TreeGridItems>
                        {
                            new TreeGridItems { TaskId = 3, TaskName = "Information Gathering", Assignee = "Ethan Walker", Designation = "Senior Business Analyst", Priority = "High", Status = "Completed", Progress = "100%" },
                            new TreeGridItems { TaskId = 4, TaskName = "Stakeholder Workshops", Assignee = "Olivia Taylor", Designation = "Business Analyst", Priority = "Medium", Status = "Completed", Progress = "100%" }
                        }
                    }
                }
            },
            new TreeGridItems
            {
                TaskId = 5, TaskName = "Solution Design", Assignee = "Liam Harris", Designation = "Solution Architect",
                Priority = "Medium", Status = "Under Review", Progress = "60%",
                Children = new List<TreeGridItems>
                {
                    new TreeGridItems { TaskId = 6, TaskName = "Architecture Review", Assignee = "Ava Martin", Designation = "Principal Engineer", Priority = "Medium", Status = "Under Review", Progress = "70%" },
                    new TreeGridItems { TaskId = 7, TaskName = "Security Assessment", Assignee = "Noah Clark", Designation = "Security Engineer", Priority = "High", Status = "Blocked", Progress = "30%" }
                }
            }
        };
    }
}
