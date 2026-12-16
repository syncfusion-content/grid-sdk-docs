public IActionResult Index()
{
    ViewBag.datasource = ExpandTreeData.GetExpandData();
    return View();
}

public class ExpandTreeData
{
    public int TaskId { get; set; }
    public string TaskName { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public int Duration { get; set; }
    public int Progress { get; set; }
    public string Priority { get; set; }
    public bool IsExpanded { get; set; }
    public List<ExpandTreeData> Children { get; set; }

    public static List<ExpandTreeData> GetExpandData()
    {
        return new List<ExpandTreeData>()
        {
            new ExpandTreeData() { TaskId = 1, TaskName = "Project Planning", StartDate = new DateTime(2024, 1, 2), EndDate = new DateTime(2024, 1, 20), Duration = 18, Progress = 60, Priority = "High", IsExpanded = true,
                Children = new List<ExpandTreeData>()
                {
                    new ExpandTreeData() { TaskId = 2, TaskName = "Define scope", StartDate = new DateTime(2024, 1, 2), EndDate = new DateTime(2024, 1, 6), Duration = 4, Progress = 100, Priority = "High" },
                    new ExpandTreeData() { TaskId = 3, TaskName = "Assign resources", StartDate = new DateTime(2024, 1, 8), EndDate = new DateTime(2024, 1, 12), Duration = 4, Progress = 70, Priority = "Normal" },
                    new ExpandTreeData() { TaskId = 4, TaskName = "Approve budget", StartDate = new DateTime(2024, 1, 15), EndDate = new DateTime(2024, 1, 20), Duration = 5, Progress = 30, Priority = "Low" }
                }
            },
            new ExpandTreeData() { TaskId = 5, TaskName = "Design", StartDate = new DateTime(2024, 2, 1), EndDate = new DateTime(2024, 2, 28), Duration = 27, Progress = 45, Priority = "Normal", IsExpanded = false,
                Children = new List<ExpandTreeData>()
                {
                    new ExpandTreeData() { TaskId = 6, TaskName = "Wireframes", StartDate = new DateTime(2024, 2, 1), EndDate = new DateTime(2024, 2, 10), Duration = 9, Progress = 80, Priority = "High" },
                    new ExpandTreeData() { TaskId = 7, TaskName = "Visual design", StartDate = new DateTime(2024, 2, 12), EndDate = new DateTime(2024, 2, 28), Duration = 12, Progress = 20, Priority = "Normal" }
                }
            },
            new ExpandTreeData() { TaskId = 8, TaskName = "Release", StartDate = new DateTime(2024, 3, 1), EndDate = new DateTime(2024, 3, 15), Duration = 10, Progress = 0, Priority = "Low", IsExpanded = false }
        };
    }
}
