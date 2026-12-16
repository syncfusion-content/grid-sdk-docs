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
    public int Duration { get; set; }
    public List<TreeGridItems> Children { get; set; }

    public static List<TreeGridItems> GetDefaultData()
    {
        return new List<TreeGridItems>
        {
            new TreeGridItems
            {
                TaskId = 1, TaskName = "Planning", StartDate = new DateTime(2017, 2, 3), Duration = 5,
                Children = new List<TreeGridItems>
                {
                    new TreeGridItems { TaskId = 2, TaskName = "Plan timeline", StartDate = new DateTime(2017, 2, 3), Duration = 5 },
                    new TreeGridItems { TaskId = 3, TaskName = "Plan budget", StartDate = new DateTime(2017, 2, 3), Duration = 5 },
                    new TreeGridItems { TaskId = 4, TaskName = "Allocate resources", StartDate = new DateTime(2017, 2, 3), Duration = 5 },
                    new TreeGridItems { TaskId = 5, TaskName = "Planning complete", StartDate = new DateTime(2017, 2, 7), Duration = 0 }
                }
            },
            new TreeGridItems
            {
                TaskId = 6, TaskName = "Design", StartDate = new DateTime(2017, 2, 10), Duration = 3,
                Children = new List<TreeGridItems>
                {
                    new TreeGridItems { TaskId = 7, TaskName = "Software Specification", StartDate = new DateTime(2017, 2, 10), Duration = 3 },
                    new TreeGridItems { TaskId = 8, TaskName = "Develop prototype", StartDate = new DateTime(2017, 2, 10), Duration = 3 },
                    new TreeGridItems { TaskId = 9, TaskName = "Get approval from customer", StartDate = new DateTime(2017, 2, 13), Duration = 2 },
                    new TreeGridItems { TaskId = 10, TaskName = "Design Documentation", StartDate = new DateTime(2017, 2, 13), Duration = 2 }
                }
            },
            new TreeGridItems
            {
                TaskId = 11, TaskName = "Implementation Phase", StartDate = new DateTime(2017, 2, 17), Duration = 11,
                Children = new List<TreeGridItems>
                {
                    new TreeGridItems
                    {
                        TaskId = 12, TaskName = "Phase 1", StartDate = new DateTime(2017, 2, 17), Duration = 11,
                        Children = new List<TreeGridItems>
                        {
                            new TreeGridItems { TaskId = 13, TaskName = "Development Task 1", StartDate = new DateTime(2017, 2, 17), Duration = 3 },
                            new TreeGridItems { TaskId = 14, TaskName = "Development Task 2", StartDate = new DateTime(2017, 2, 17), Duration = 3 },
                            new TreeGridItems { TaskId = 15, TaskName = "Testing", StartDate = new DateTime(2017, 2, 20), Duration = 2 },
                            new TreeGridItems { TaskId = 16, TaskName = "Bug fix", StartDate = new DateTime(2017, 2, 24), Duration = 2 }
                        }
                    }
                }
            }
        };
    }
}
