export interface ColumnDefinition {
    field: string;
    headerText: string;
    width: number;
    type?: string;
    format?: string;
    textAlign?: 'Right';
}

export const columnDefinitions: ColumnDefinition[] = [
    { field: 'EmployeeID', headerText: 'Employee ID', width: 110, textAlign: 'Right' },
    { field: 'FirstName', headerText: 'First Name', width: 120 },
    { field: 'LastName', headerText: 'Last Name', width: 120 },
    { field: 'Email', headerText: 'Email', width: 260 },
    { field: 'Phone', headerText: 'Phone', width: 150 },
    { field: 'Department', headerText: 'Department', width: 140 },
    { field: 'JobTitle', headerText: 'Job Title', width: 190 },
    { field: 'Manager', headerText: 'Manager', width: 150 },
    { field: 'Location', headerText: 'Location', width: 120 },
    { field: 'Country', headerText: 'Country', width: 140 },
    { field: 'HireDate', headerText: 'Hire Date', width: 120, type: 'date', format: 'yMd' },
    { field: 'BirthDate', headerText: 'Birth Date', width: 120, type: 'date', format: 'yMd' },
    { field: 'Gender', headerText: 'Gender', width: 110 },
    { field: 'MaritalStatus', headerText: 'Marital Status', width: 130 },
    { field: 'EmploymentType', headerText: 'Employment Type', width: 150 },
    { field: 'Status', headerText: 'Status', width: 110 },
    { field: 'Salary', headerText: 'Salary', width: 110, format: 'C0', textAlign: 'Right' },
    { field: 'Bonus', headerText: 'Bonus', width: 100, format: 'C0', textAlign: 'Right' },
    { field: 'PayGrade', headerText: 'Pay Grade', width: 100 },
    { field: 'PerformanceRating', headerText: 'Performance Rating', width: 170, textAlign: 'Right' },
    { field: 'LastReviewDate', headerText: 'Last Review Date', width: 160, type: 'date', format: 'yMd' },
    { field: 'NextReviewDate', headerText: 'Next Review Date', width: 160, type: 'date', format: 'yMd' },
    { field: 'VacationDays', headerText: 'Vacation Days', width: 130, textAlign: 'Right' },
    { field: 'SickDays', headerText: 'Sick Days', width: 110, textAlign: 'Right' },
    { field: 'TrainingHours', headerText: 'Training Hours', width: 130, textAlign: 'Right' },
    { field: 'ProjectsAssigned', headerText: 'Projects Assigned', width: 160, textAlign: 'Right' },
    { field: 'CertificationCount', headerText: 'Certification Count', width: 170, textAlign: 'Right' },
    { field: 'OvertimeHours', headerText: 'Overtime Hours', width: 140, textAlign: 'Right' },
    { field: 'TeamSize', headerText: 'Team Size', width: 110, textAlign: 'Right' },
    { field: 'ShiftType', headerText: 'Shift Type', width: 110 },
    { field: 'WorkMode', headerText: 'Work Mode', width: 120 },
    { field: 'OfficeFloor', headerText: 'Office Floor', width: 120, textAlign: 'Right' },
    { field: 'DeskNumber', headerText: 'Desk Number', width: 120 },
    { field: 'CostCenter', headerText: 'Cost Center', width: 120 },
    { field: 'EmergencyContact', headerText: 'Emergency Contact', width: 190 },
    { field: 'Education', headerText: 'Education', width: 150 },
    { field: 'YearsOfExperience', headerText: 'Years of Experience', width: 170, textAlign: 'Right' },
    { field: 'PrimarySkill', headerText: 'Primary Skill', width: 160 },
    { field: 'Language', headerText: 'Language', width: 110 },
    { field: 'NoticePeriodDays', headerText: 'Notice Period (Days)', width: 170, textAlign: 'Right' },
    { field: 'TimeZone', headerText: 'Time Zone', width: 120 },
    { field: 'BenefitsPlan', headerText: 'Benefits Plan', width: 130 }
];

const firstNames = ['Anna', 'Ben', 'Chloe', 'David', 'Elena', 'Farid', 'Grace', 'Hugo', 'Iris', 'Jonas', 'Kavya', 'Liam', 'Maya', 'Noah', 'Olivia', 'Pedro'];
const lastNames = ['Anderson', 'Brown', 'Chen', 'Dubois', 'Evans', 'Fischer', 'Garcia', 'Hansen', 'Ito', 'Johnson', 'Kumar', 'Lopez', 'Miller', 'Nguyen', 'Okafor'];
const locations = [
    { city: 'New York', country: 'United States', timeZone: 'UTC-05:00' },
    { city: 'London', country: 'United Kingdom', timeZone: 'UTC+00:00' },
    { city: 'Berlin', country: 'Germany', timeZone: 'UTC+01:00' },
    { city: 'Bengaluru', country: 'India', timeZone: 'UTC+05:30' },
    { city: 'Singapore', country: 'Singapore', timeZone: 'UTC+08:00' },
    { city: 'Sydney', country: 'Australia', timeZone: 'UTC+10:00' }
];
const jobTitlesByDepartment: { [key: string]: string[] } = {
    Engineering: ['Software Engineer', 'QA Engineer', 'DevOps Engineer', 'Engineering Manager'],
    Finance: ['Financial Analyst', 'Accountant', 'Payroll Specialist', 'Finance Manager'],
    Marketing: ['Content Strategist', 'SEO Specialist', 'Brand Manager', 'Marketing Analyst'],
    Sales: ['Account Executive', 'Sales Engineer', 'Business Developer', 'Sales Manager'],
    'Human Resources': ['HR Generalist', 'Recruiter', 'Talent Partner', 'HR Manager'],
    Support: ['Support Engineer', 'Customer Success Manager', 'Technical Writer', 'Support Lead']
};
const departments = Object.keys(jobTitlesByDepartment);
const managers = ['Sarah Mitchell', 'Rajesh Patel', 'Laura Schmidt', 'Michael Turner', 'Akiko Tanaka', 'Daniel Costa'];
const genders = ['Female', 'Male', 'Non-binary'];
const maritalStatuses = ['Single', 'Married', 'Divorced'];
const employmentTypes = ['Full-time', 'Part-time', 'Contract'];
const statuses = ['Active', 'On Leave', 'Probation'];
const payGrades = ['G3', 'G4', 'G5', 'G6', 'G7'];
const shiftTypes = ['Day', 'Evening', 'Night', 'Flexible'];
const workModes = ['On-site', 'Remote', 'Hybrid'];
const educations = ['High School', 'Bachelor\'s Degree', 'Master\'s Degree', 'Doctorate'];
const skills = ['JavaScript', 'Data Analysis', 'Project Management', 'Negotiation', 'Accounting', 'Cloud Architecture', 'Public Speaking'];
const languages = ['English', 'German', 'Hindi', 'Spanish', 'Japanese', 'French'];
const benefitsPlans = ['Basic', 'Standard', 'Premium'];

function pick<T>(items: T[], n: number): T {
    return items[n % items.length];
}

export const generateData = (count: number): Object[] => {
    const data: Object[] = [];
    for (let i = 0; i < count; i++) {
        const firstName = pick(firstNames, i);
        const lastName = pick(lastNames, Math.floor(i / firstNames.length) + i);
        const department = pick(departments, i * 5 + Math.floor(i / 6));
        const location = pick(locations, i * 7 + Math.floor(i / 6));
        const hireDate = new Date(2005, 0, 1 + (i * 97) % 7600);
        const birthDate = new Date(hireDate.getFullYear() - 22 - (i * 7) % 20, (i * 5) % 12, 1 + (i * 3) % 28);
        const grade = (i * 3) % payGrades.length;
        const salary = 42000 + grade * 18000 + (i * 1375) % 12000;
        data.push({
            EmployeeID: 10001 + i,
            FirstName: firstName,
            LastName: lastName,
            Email: (firstName + '.' + lastName + (10001 + i)).toLowerCase() + '@example.com',
            Phone: '+1-555-' + String(100 + i % 900) + '-' + String(1000 + (i * 7) % 9000),
            Department: department,
            JobTitle: pick(jobTitlesByDepartment[department], i * 3 + Math.floor(i / 4)),
            Manager: pick(managers, i + Math.floor(i / 6)),
            Location: location.city,
            Country: location.country,
            HireDate: hireDate,
            BirthDate: birthDate,
            Gender: pick(genders, i * 5 + 1),
            MaritalStatus: pick(maritalStatuses, i * 7 + Math.floor(i / 3)),
            EmploymentType: pick(employmentTypes, i * 11 + Math.floor(i / 5)),
            Status: pick(statuses, i * 13 + Math.floor(i / 7)),
            Salary: salary,
            Bonus: Math.round(salary * (0.05 + (i % 5) * 0.02) / 100) * 100,
            PayGrade: payGrades[grade],
            PerformanceRating: 1 + (i * 7 + Math.floor(i / 5)) % 5,
            LastReviewDate: new Date(2025, (i * 3) % 6, 1 + (i * 5) % 28),
            NextReviewDate: new Date(2026, (i * 3) % 6 + 6 * (i % 2), 1 + (i * 5) % 28),
            VacationDays: 10 + (i * 3) % 16,
            SickDays: (i * 7) % 9,
            TrainingHours: 8 + (i * 5) % 57,
            ProjectsAssigned: 1 + (i * 3) % 8,
            CertificationCount: (i * 7) % 6,
            OvertimeHours: (i * 11) % 41,
            TeamSize: 3 + (i * 5) % 18,
            ShiftType: pick(shiftTypes, i * 3 + Math.floor(i / 4)),
            WorkMode: pick(workModes, i * 5 + Math.floor(i / 3)),
            OfficeFloor: 1 + (i * 3) % 12,
            DeskNumber: 'D-' + (100 + (i * 17) % 400),
            CostCenter: 'CC-' + (1000 + (i % 12) * 10),
            EmergencyContact: pick(firstNames, i * 3 + 5) + ' ' + lastName,
            Education: pick(educations, i * 3 + Math.floor(i / 5)),
            YearsOfExperience: 2025 - hireDate.getFullYear() + (i * 3) % 6,
            PrimarySkill: pick(skills, i * 5 + Math.floor(i / 3)),
            Language: pick(languages, i * 7 + Math.floor(i / 5)),
            NoticePeriodDays: pick([15, 30, 45, 60, 90], i * 3 + Math.floor(i / 5)),
            TimeZone: location.timeZone,
            BenefitsPlan: pick(benefitsPlans, i * 5 + Math.floor(i / 3))
        });
    }
    return data;
};

export const bothData = generateData(100000);
