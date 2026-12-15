public class EmployeeRecord
{
    public int EmployeeID { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public DateTime BirthDate { get; set; }
    public DateTime HireDate { get; set; }
    public int YearsOfService { get; set; }
    public string PayGrade { get; set; }
    public string JobLevel { get; set; }
    public string Department { get; set; }
    public string JobTitle { get; set; }
    public string EmploymentType { get; set; }
    public string WorkLocation { get; set; }
    public string StateRegion { get; set; }
    public string Country { get; set; }
    public string TimeZone { get; set; }
    public string WorkEmail { get; set; }
    public string ManagerName { get; set; }
    public string TeamName { get; set; }
    public string CostCenter { get; set; }
    public long BaseSalary { get; set; }
    public string CurrencyCode { get; set; }
    public int BonusPercent { get; set; }
    public long BonusAmount { get; set; }
    public int StockOptions { get; set; }
    public int AnnualLeaveDays { get; set; }
    public int SickLeaveDays { get; set; }
    public int RemainingLeaveDays { get; set; }
    public double WorkingHoursPerWeek { get; set; }
    public int RemoteWorkDays { get; set; }
    public double PerformanceRating { get; set; }
    public DateTime LastReviewDate { get; set; }
    public DateTime NextReviewDate { get; set; }
    public DateTime LastPromotionDate { get; set; }
    public int TrainingHours { get; set; }
    public int TrainingBudget { get; set; }
    public int CertificationCount { get; set; }
    public string PrimarySkill { get; set; }
    public string SecondarySkill { get; set; }
    public int ProjectsCompleted { get; set; }
    public int OnTimeDeliveryPercent { get; set; }
    public double CustomerSatisfactionScore { get; set; }
    public int OfficeFloor { get; set; }
    public string DeskCode { get; set; }
    public string ParkingSpace { get; set; }
    public string BadgeStatus { get; set; }
    public string EmergencyContactName { get; set; }
    public string EmergencyContactRelation { get; set; }
    public string HealthInsurancePlan { get; set; }
    public string RetirementPlanEnrollment { get; set; }
    public string PrimaryLanguage { get; set; }
}

public IActionResult DomVirtualizationColumn()
{
    string[] firstNames = { "Olivia", "Liam", "Aiko", "Mateus", "Priya", "Lukas", "Chloe", "Hiroshi", "Amara", "Ethan" };
    string[] lastNames = { "Carter", "Nguyen", "Tanaka", "Silva", "Patel", "Mueller", "Dubois", "Okafor", "Sato", "Brown" };
    string[] departments = { "Engineering", "Data and Analytics", "Product Design", "Finance", "Human Resources", "Operations", "Customer Support", "Sales" };
    string[] jobTitles = { "Software Engineer", "Data Analyst", "UX Designer", "Financial Analyst", "HR Specialist", "Operations Manager", "Support Specialist", "Account Executive" };
    string[] primarySkills = { "Cloud Architecture", "SQL and Reporting", "User Research", "Financial Modeling", "Talent Acquisition", "Supply Chain Planning", "Customer Success", "Enterprise Sales" };
    string[] secondarySkills = { "DevOps", "Machine Learning", "Prototyping", "Budgeting", "Employee Relations", "Logistics", "Ticket Triage", "Negotiation" };
    string[] jobLevels = { "Associate", "Specialist", "Senior", "Lead", "Manager", "Director" };
    int[] bonusPercents = { 5, 8, 10, 12, 15, 18 };
    var locations = new[]
    {
        (City: "Seattle", State: "Washington", Country: "United States", TimeZone: "America/Los_Angeles", Currency: "USD", Language: "English", BaseSalary: 118000L),
        (City: "Toronto", State: "Ontario", Country: "Canada", TimeZone: "America/Toronto", Currency: "CAD", Language: "English", BaseSalary: 112000L),
        (City: "Berlin", State: "Berlin", Country: "Germany", TimeZone: "Europe/Berlin", Currency: "EUR", Language: "German", BaseSalary: 82000L),
        (City: "Paris", State: "Ile-de-France", Country: "France", TimeZone: "Europe/Paris", Currency: "EUR", Language: "French", BaseSalary: 78000L),
        (City: "Tokyo", State: "Tokyo", Country: "Japan", TimeZone: "Asia/Tokyo", Currency: "JPY", Language: "Japanese", BaseSalary: 9800000L),
        (City: "Sao Paulo", State: "Sao Paulo", Country: "Brazil", TimeZone: "America/Sao_Paulo", Currency: "BRL", Language: "Portuguese", BaseSalary: 290000L),
        (City: "Mumbai", State: "Maharashtra", Country: "India", TimeZone: "Asia/Kolkata", Currency: "INR", Language: "Hindi", BaseSalary: 2400000L),
        (City: "Sydney", State: "New South Wales", Country: "Australia", TimeZone: "Australia/Sydney", Currency: "AUD", Language: "English", BaseSalary: 135000L)
    };
    var referenceDate = new DateTime(2025, 6, 30);

    string PersonName(int id) => $"{firstNames[id % 10]} {lastNames[(id / 10) % 10]}";

    var employees = new List<EmployeeRecord>();
    for (int i = 1; i <= 100; i++)
    {
        var loc = locations[i % locations.Length];
        int dept = i % departments.Length;
        int lvl = i % jobLevels.Length;
        string first = firstNames[i % 10];
        string last = lastNames[(i / 10) % 10];
        var birth = new DateTime(1965 + (i * 7) % 25, (i * 5) % 12 + 1, 1 + (i * 11) % 28);
        var hire = new DateTime(birth.Year + 23 + i % 8, (i * 3) % 12 + 1, 1 + (i * 13) % 28);
        var lastReview = new DateTime(2024, (i * 5) % 12 + 1, 1 + (i * 7) % 28);
        int annualLeave = 20 + lvl;
        long salary = (long)Math.Round(loc.BaseSalary * (1 + lvl * 0.2) / 100) * 100;
        employees.Add(new EmployeeRecord
        {
            EmployeeID = 1000 + i,
            FirstName = first,
            LastName = last,
            BirthDate = birth,
            HireDate = hire,
            YearsOfService = (int)((referenceDate - hire).TotalDays / 365.25),
            PayGrade = $"PG-{10 + lvl}",
            JobLevel = jobLevels[lvl],
            Department = departments[dept],
            JobTitle = jobTitles[dept],
            EmploymentType = i % 10 == 9 ? "Contract" : "Full-time",
            WorkLocation = loc.City,
            StateRegion = loc.State,
            Country = loc.Country,
            TimeZone = loc.TimeZone,
            WorkEmail = $"{first.ToLower()}.{last.ToLower()}{i}@example.com",
            ManagerName = PersonName(((i + 4) % 10) + 1),
            TeamName = $"{departments[dept]} Team {new[] { "Alpha", "Beta", "Gamma" }[i % 3]}",
            CostCenter = $"CC-{1000 + dept * 10 + i % 3}",
            BaseSalary = salary,
            CurrencyCode = loc.Currency,
            BonusPercent = bonusPercents[lvl],
            BonusAmount = (long)Math.Round(salary * bonusPercents[lvl] / 100.0),
            StockOptions = lvl * 250,
            AnnualLeaveDays = annualLeave,
            SickLeaveDays = 5 + i % 4,
            RemainingLeaveDays = annualLeave - (i * 3) % 12,
            WorkingHoursPerWeek = i % 5 == 0 ? 37.5 : 40,
            RemoteWorkDays = new[] { 0, 1, 2, 3, 5 }[i % 5],
            PerformanceRating = new[] { 3.0, 3.5, 4.0, 4.5, 5.0 }[(i * 2) % 5],
            LastReviewDate = lastReview,
            NextReviewDate = lastReview.AddDays(365),
            LastPromotionDate = new DateTime(hire.Year + 1 + i % 4, hire.Month, hire.Day),
            TrainingHours = 8 + (i * 5) % 40,
            TrainingBudget = (lvl + 1) * 1000,
            CertificationCount = i % 4,
            PrimarySkill = primarySkills[dept],
            SecondarySkill = secondarySkills[dept],
            ProjectsCompleted = 1 + (i * 3) % 12,
            OnTimeDeliveryPercent = 80 + (i * 7) % 20,
            CustomerSatisfactionScore = Math.Round(3.8 + ((i * 3) % 12) / 10.0, 1),
            OfficeFloor = 1 + i % 12,
            DeskCode = $"{(char)(65 + i % 6)}-{100 + (i * 17) % 200}",
            ParkingSpace = $"P{1 + i % 3}-{10 + i % 40}",
            BadgeStatus = new[] { "Active", "Active", "Active", "On leave" }[i % 4],
            EmergencyContactName = PersonName(i > 50 ? i - 50 : i + 50),
            EmergencyContactRelation = new[] { "Spouse", "Parent", "Sibling", "Friend" }[i % 4],
            HealthInsurancePlan = new[] { "Standard PPO", "Plus HMO", "Basic HDHP", "Family Plus" }[i % 4],
            RetirementPlanEnrollment = i % 5 == 0 ? "Not enrolled" : "Enrolled",
            PrimaryLanguage = loc.Language
        });
    }

    ViewBag.datasource = employees;
    return View();
}
