public IActionResult Index()
{
    var tree = TreeGridItems.GetDefaultData();
    ViewBag.datasource = tree;
    return View();
}

public class TreeGridItems
{
    public TreeGridItems() { }
    public int TaskId { get; set; }
    public string TaskName { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public int Duration { get; set; }
    public int Progress { get; set; }
    public string Priority { get; set; }
    public bool IsExpanded { get; set; }
    public List<TreeGridItems> Children { get; set; }

    public static List<TreeGridItems> GetDefaultData()
    {
        return new List<TreeGridItems>
        {
            new TreeGridItems
            {
                TaskId = 1, TaskName = "Planning", StartDate = new DateTime(2017, 2, 3), EndDate = new DateTime(2017, 2, 7),
                Duration = 5, Progress = 100, Priority = "Normal", IsExpanded = true,
                Children = new List<TreeGridItems>
                {
                    new TreeGridItems
                    {
                        TaskId = 2, TaskName = "Plan timeline", StartDate = new DateTime(2017, 2, 3), EndDate = new DateTime(2017, 2, 7),
                        Duration = 10, Progress = 100, Priority = "Normal", IsExpanded = true,
                        Children = new List<TreeGridItems>
                        {
                            new TreeGridItems
                            {
                                TaskId = 3, TaskName = "Plan budget", StartDate = new DateTime(2017, 2, 3), EndDate = new DateTime(2017, 2, 7),
                                Duration = 15, Progress = 100, Priority = "Low", IsExpanded = false,
                                Children = new List<TreeGridItems>
                                {
                                    new TreeGridItems { TaskId = 4, TaskName = "Allocate resources", StartDate = new DateTime(2017, 2, 3), EndDate = new DateTime(2017, 2, 7), Duration = 25, Progress = 100, Priority = "Critical" },
                                    new TreeGridItems { TaskId = 5, TaskName = "Planning complete", StartDate = new DateTime(2017, 2, 7), EndDate = new DateTime(2017, 2, 7), Duration = 30, Progress = 0, Priority = "Low" }
                                }
                            }
                        }
                    }
                }
            },
            new TreeGridItems
            {
                TaskId = 6, TaskName = "Design", StartDate = new DateTime(2017, 2, 10), EndDate = new DateTime(2017, 2, 14),
                Duration = 3, Progress = 86, Priority = "High", IsExpanded = false,
                Children = new List<TreeGridItems>
                {
                    new TreeGridItems { TaskId = 7, TaskName = "Software Specification", StartDate = new DateTime(2017, 2, 10), EndDate = new DateTime(2017, 2, 12), Duration = 3, Progress = 60, Priority = "Normal" },
                    new TreeGridItems { TaskId = 8, TaskName = "Develop prototype", StartDate = new DateTime(2017, 2, 10), EndDate = new DateTime(2017, 2, 12), Duration = 3, Progress = 100, Priority = "Critical" }
                }
            }
        };
    }
}
