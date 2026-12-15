public IActionResult Index()
{
    ViewBag.dataSource = GetEmployeeData();
    return View();
}

private List<EmployeeData> GetEmployeeData()
{
    return new List<EmployeeData>
    {
        new EmployeeData { EmployeeID = 1001, Name = "Maria Anders", Role = "Frontend Developer", Skills = new List<string> { "JavaScript", "TypeScript", "CSS" }, Departments = new List<string> { "Engineering", "Design" } },
        new EmployeeData { EmployeeID = 1002, Name = "Ana Trujillo", Role = "Backend Developer", Skills = new List<string> { "C#", "SQL", "Azure" }, Departments = new List<string> { "Engineering" } },
        new EmployeeData { EmployeeID = 1003, Name = "Antonio Moreno", Role = "Data Analyst", Skills = new List<string> { "SQL", "Python", "Power BI" }, Departments = new List<string> { "Analytics", "Finance" } },
        new EmployeeData { EmployeeID = 1004, Name = "Thomas Hardy", Role = "UI Designer", Skills = new List<string> { "Figma", "CSS", "Accessibility" }, Departments = new List<string> { "Design" } },
        new EmployeeData { EmployeeID = 1005, Name = "Christina Berglund", Role = "DevOps Engineer", Skills = new List<string> { "Azure", "Docker", "Python" }, Departments = new List<string> { "Engineering", "Operations" } },
        new EmployeeData { EmployeeID = 1006, Name = "Hanna Moos", Role = "QA Engineer", Skills = new List<string> { "TypeScript", "Testing", "Accessibility" }, Departments = new List<string> { "Engineering", "Quality" } },
        new EmployeeData { EmployeeID = 1007, Name = "Frederique Citeaux", Role = "Business Analyst", Skills = new List<string> { "Power BI", "SQL", "Communication" }, Departments = new List<string> { "Analytics", "Operations" } },
        new EmployeeData { EmployeeID = 1008, Name = "Martin Sommer", Role = "Full Stack Developer", Skills = new List<string> { "JavaScript", "C#", "Docker" }, Departments = new List<string> { "Engineering" } },
        new EmployeeData { EmployeeID = 1009, Name = "Laurence Lebihan", Role = "Product Designer", Skills = new List<string> { "Figma", "Communication", "CSS" }, Departments = new List<string> { "Design", "Product" } },
        new EmployeeData { EmployeeID = 1010, Name = "Elizabeth Lincoln", Role = "Finance Analyst", Skills = new List<string> { "Excel", "SQL", "Communication" }, Departments = new List<string> { "Finance" } },
        new EmployeeData { EmployeeID = 1011, Name = "Victoria Ashworth", Role = "Test Automation Engineer", Skills = new List<string> { "Testing", "JavaScript", "Docker" }, Departments = new List<string> { "Quality", "Engineering" } },
        new EmployeeData { EmployeeID = 1012, Name = "Patricio Simpson", Role = "Product Manager", Skills = new List<string> { "Communication", "Power BI", "Excel" }, Departments = new List<string> { "Product", "Operations" } }
    };
}

public class EmployeeData
{
    public int EmployeeID { get; set; }
    public string Name { get; set; }
    public string Role { get; set; }
    public List<string> Skills { get; set; }
    public List<string> Departments { get; set; }
}
