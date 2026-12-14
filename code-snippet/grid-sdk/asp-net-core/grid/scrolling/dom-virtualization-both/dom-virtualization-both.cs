public ActionResult Index()
{
    ViewBag.dataSource = GenerateData(100000);
    return View();
}

private List<ExpandoObject> GenerateData(int rowCount)
{
    var firstNames = new[] { "Olivia", "Liam", "Emma", "Noah", "Ava", "Ethan", "Sophia", "Mason", "Isabella", "Lucas", "Mia", "Henry" };
    var lastNames = new[] { "Anderson", "Brooks", "Carter", "Davis", "Edwards", "Foster", "Garcia", "Hughes", "Ivanov", "Jenkins", "Kim", "Lopez", "Morgan" };
    var departments = new[]
    {
        new { Name = "Engineering", Titles = new[] { "Software Engineer", "QA Engineer", "DevOps Engineer", "Engineering Manager" }, Cost = 1040 },
        new { Name = "Sales", Titles = new[] { "Account Executive", "Sales Manager", "Business Analyst", "Sales Associate" }, Cost = 2010 },
        new { Name = "Human Resources", Titles = new[] { "HR Generalist", "Recruiter", "HR Manager", "Payroll Specialist" }, Cost = 3020 },
        new { Name = "Finance", Titles = new[] { "Accountant", "Financial Analyst", "Controller", "Auditor" }, Cost = 4030 },
        new { Name = "Marketing", Titles = new[] { "Content Strategist", "Marketing Manager", "SEO Specialist", "Brand Designer" }, Cost = 5050 },
        new { Name = "Customer Support", Titles = new[] { "Support Engineer", "Support Lead", "Customer Success Manager", "Technical Writer" }, Cost = 6070 }
    };
    var offices = new[]
    {
        new { City = "New York", Country = "United States", Dial = "+1", Zone = "UTC-05:00" },
        new { City = "London", Country = "United Kingdom", Dial = "+44", Zone = "UTC+00:00" },
        new { City = "Berlin", Country = "Germany", Dial = "+49", Zone = "UTC+01:00" },
        new { City = "Bengaluru", Country = "India", Dial = "+91", Zone = "UTC+05:30" },
        new { City = "Singapore", Country = "Singapore", Dial = "+65", Zone = "UTC+08:00" },
        new { City = "Sydney", Country = "Australia", Dial = "+61", Zone = "UTC+10:00" }
    };
    var teams = new[] { "Platform", "Growth", "Core", "Insights", "Delivery", "Enablement" };
    var genders = new[] { "Female", "Male" };
    var maritalStatuses = new[] { "Single", "Married", "Divorced" };
    var employmentTypes = new[] { "Full-time", "Part-time", "Contract" };
    var statuses = new[] { "Active", "Active", "Active", "On Leave", "Probation" };
    var shifts = new[] { "Day", "Evening", "Night", "Flexible" };
    var workModes = new[] { "On-site", "Hybrid", "Remote" };
    var educations = new[] { "High School", "Bachelor's", "Master's", "Doctorate" };
    var skills = new[] { "C#", "SQL", "JavaScript", "Negotiation", "Recruiting", "Forecasting", "Copywriting", "Troubleshooting" };
    var languages = new[] { "English", "German", "Hindi", "Mandarin", "Spanish" };
    var payGrades = new[] { "G1", "G2", "G3", "G4", "G5", "G6" };

    var data = new List<ExpandoObject>(rowCount);
    for (int i = 0; i < rowCount; i++)
    {
        var first = firstNames[i % firstNames.Length];
        var last = lastNames[(i / firstNames.Length + i) % lastNames.Length];
        var dept = departments[i % departments.Length];
        var office = offices[(i / 2) % offices.Length];
        var birthDate = new DateTime(1960, 1, 1).AddDays(i * 53 % 15700);
        var baseHireDate = new DateTime(2005, 1, 1).AddDays(i * 37 % 7300);
        var minHireDate = birthDate.AddYears(20);
        var hireDate = baseHireDate > minHireDate ? baseHireDate : minHireDate;
        var lastReview = new DateTime(2025, 1, 1).AddDays(i * 11 % 365);
        var grade = i % payGrades.Length;
        var salary = 40000 + grade * 15000 + i * 91 % 10000;

        IDictionary<string, object> row = new ExpandoObject();
        row["EmployeeID"] = 1001 + i;
        row["FirstName"] = first;
        row["LastName"] = last;
        row["Email"] = (first + "." + last + (1001 + i)).ToLower() + "@example.com";
        row["Phone"] = office.Dial + "-555-" + (100 + i * 7 % 900) + "-" + (1000 + i * 13 % 9000);
        row["Department"] = dept.Name;
        row["JobTitle"] = dept.Titles[i / departments.Length % dept.Titles.Length];
        row["Manager"] = firstNames[(i + 3) % firstNames.Length] + " " + lastNames[(i + 7) % lastNames.Length];
        row["Location"] = office.City;
        row["Country"] = office.Country;
        row["HireDate"] = hireDate;
        row["BirthDate"] = birthDate;
        row["Gender"] = genders[i % genders.Length];
        row["MaritalStatus"] = maritalStatuses[i % maritalStatuses.Length];
        row["EmploymentType"] = employmentTypes[i % 7 % employmentTypes.Length];
        row["Status"] = statuses[i % statuses.Length];
        row["Salary"] = salary;
        row["Bonus"] = salary * (5 + i % 10) / 100;
        row["PayGrade"] = payGrades[grade];
        row["PerformanceRating"] = 1 + i * 7 % 5;
        row["LastReviewDate"] = lastReview;
        row["NextReviewDate"] = lastReview.AddMonths(12);
        row["VacationDays"] = 10 + i % 16;
        row["SickDays"] = i % 8;
        row["TrainingHours"] = 8 + i * 3 % 60;
        row["ProjectsAssigned"] = 1 + i % 6;
        row["CertificationCount"] = i % 5;
        row["OvertimeHours"] = i * 5 % 40;
        row["TeamSize"] = 3 + i % 12;
        row["Team"] = teams[i % teams.Length];
        row["ShiftType"] = shifts[i % shifts.Length];
        row["WorkMode"] = workModes[i % workModes.Length];
        row["OfficeFloor"] = 1 + i % 12;
        row["DeskNumber"] = "D-" + (101 + i % 12 * 100 + i % 50);
        row["CostCenter"] = "CC-" + (dept.Cost + i % 3);
        row["EmergencyContact"] = firstNames[(i + 5) % firstNames.Length] + " " + last;
        row["Education"] = educations[i % educations.Length];
        row["YearsOfExperience"] = Math.Max(0, 2025 - hireDate.Year + i % 4);
        row["PrimarySkill"] = skills[(i / departments.Length + i) % skills.Length];
        row["Language"] = languages[i % languages.Length];
        row["NoticePeriodDays"] = (i % 4 + 1) * 15;
        row["TimeZone"] = office.Zone;
        data.Add((ExpandoObject)row);
    }
    return data;
}
