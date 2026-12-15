public IActionResult Index()
{
    ViewBag.dataSource = GetTicketData();
    return View();
}

private List<TicketData> GetTicketData()
{
    return new List<TicketData>
    {
        new TicketData { TicketID = 65801, Title = "Login failure on mobile", Assignee = "Sarah Lee", Priority = "High", Status = "Open", EstimatedHours = 6, DueDate = new DateTime(2026, 8, 26) },
        new TicketData { TicketID = 65802, Title = "Update billing address form", Assignee = "Tom Wilson", Priority = "Low", Status = "Done", EstimatedHours = 3, DueDate = new DateTime(2026, 8, 20) },
        new TicketData { TicketID = 65803, Title = "Report export times out", Assignee = "Ana Silva", Priority = "High", Status = "In Progress", EstimatedHours = 12, DueDate = new DateTime(2026, 8, 28) },
        new TicketData { TicketID = 65804, Title = "Add dark mode setting", Assignee = "Ravi Kumar", Priority = "Medium", Status = "Open", EstimatedHours = 16, DueDate = new DateTime(2026, 9, 5) },
        new TicketData { TicketID = 65805, Title = "Payment page crashes", Assignee = "Sarah Lee", Priority = "Critical", Status = "In Progress", EstimatedHours = 8, DueDate = new DateTime(2026, 8, 24) },
        new TicketData { TicketID = 65806, Title = "Fix typo in welcome email", Assignee = "Tom Wilson", Priority = "Low", Status = "Open", EstimatedHours = 1, DueDate = new DateTime(2026, 9, 10) },
        new TicketData { TicketID = 65807, Title = "Slow dashboard loading", Assignee = "Ana Silva", Priority = "High", Status = "Done", EstimatedHours = 10, DueDate = new DateTime(2026, 8, 18) },
        new TicketData { TicketID = 65808, Title = "Password reset link expired", Assignee = "Ravi Kumar", Priority = "Medium", Status = "Done", EstimatedHours = 4, DueDate = new DateTime(2026, 8, 19) },
        new TicketData { TicketID = 65809, Title = "Migrate user data to new schema", Assignee = "Maria Garcia", Priority = "High", Status = "Open", EstimatedHours = 24, DueDate = new DateTime(2026, 9, 15) },
        new TicketData { TicketID = 65810, Title = "Improve search relevance", Assignee = "Maria Garcia", Priority = "Medium", Status = "In Progress", EstimatedHours = 20, DueDate = new DateTime(2026, 9, 12) },
        new TicketData { TicketID = 65811, Title = "Broken link in help center", Assignee = "Tom Wilson", Priority = "Low", Status = "In Progress", EstimatedHours = 2, DueDate = new DateTime(2026, 8, 30) },
        new TicketData { TicketID = 65812, Title = "Session timeout too short", Assignee = "Sarah Lee", Priority = "Critical", Status = "Open", EstimatedHours = 5, DueDate = new DateTime(2026, 8, 25) }
    };
}

public class TicketData
{
    public int TicketID { get; set; }
    public string Title { get; set; }
    public string Assignee { get; set; }
    public string Priority { get; set; }
    public string Status { get; set; }
    public int EstimatedHours { get; set; }
    public DateTime DueDate { get; set; }
}
