import { ColumnModel } from '@syncfusion/ej2-grids';

// Deterministic employee data generator. Every value is derived from the lookup arrays below.
const firstNames: string[] = ['Alex', 'Priya', 'Chen', 'Sofia', 'Liam', 'Aisha', 'Noah', 'Mia', 'Carlos', 'Elena', 'Omar', 'Hannah'];
const lastNames: string[] = ['Morgan', 'Nair', 'Wei', 'Rossi', 'Walker', 'Khan', 'Fischer', 'Torres', 'Silva', 'Ivanova', 'Haddad', 'Larsen', 'Patel'];
const departments: string[] = ['Sales', 'Finance', 'Support', 'Logistics', 'Marketing', 'Engineering', 'Legal', 'Operations'];
const jobTitles: string[] = ['Account Executive', 'Financial Analyst', 'Support Specialist', 'Logistics Coordinator', 'Marketing Manager', 'Software Engineer', 'Legal Counsel', 'Operations Lead'];
const teams: string[] = ['Alpha', 'Bravo', 'Delta', 'Orion', 'Phoenix', 'Vertex'];
const locations: { city: string, country: string, timeZone: string }[] = [
    { city: 'New York', country: 'United States', timeZone: 'UTC-05:00' },
    { city: 'London', country: 'United Kingdom', timeZone: 'UTC+00:00' },
    { city: 'Berlin', country: 'Germany', timeZone: 'UTC+01:00' },
    { city: 'Mumbai', country: 'India', timeZone: 'UTC+05:30' },
    { city: 'Singapore', country: 'Singapore', timeZone: 'UTC+08:00' },
    { city: 'Sydney', country: 'Australia', timeZone: 'UTC+10:00' }
];
const genders: string[] = ['Female', 'Male', 'Non-binary'];
const maritalStatuses: string[] = ['Single', 'Married', 'Divorced'];
const employmentTypes: string[] = ['Full-time', 'Part-time', 'Contract'];
const statuses: string[] = ['Active', 'On Leave', 'Probation'];
const payGrades: string[] = ['L1', 'L2', 'L3', 'L4', 'L5'];
const shiftTypes: string[] = ['Day', 'Evening', 'Night', 'Rotational'];
const workModes: string[] = ['On-site', 'Hybrid', 'Remote'];
const educations: string[] = ['High School', 'Bachelor', 'Master', 'Doctorate'];
const skills: string[] = ['JavaScript', 'Negotiation', 'Data Analysis', 'Project Planning', 'Customer Care', 'Contract Law', 'SEO', 'Forecasting'];
const languages: string[] = ['English', 'German', 'Hindi', 'Spanish', 'French', 'Mandarin'];

function pick<T>(list: T[], index: number): T {
    return list[index % list.length];
}

export function generateEmployees(rowCount: number): Object[] {
    const data: Object[] = [];
    for (let i = 1; i <= rowCount; i++) {
        const first: string = pick(firstNames, i * 5);
        const last: string = pick(lastNames, i * 3 + 1);
        const location = pick(locations, i * 7);
        const birthYear: number = 1960 + (i * 7) % 44;
        let hireYear: number = Math.max(2005, birthYear + 22);
        hireYear += (i * 5) % (2026 - hireYear);
        data.push({
            EmployeeID: 1000 + i,
            FirstName: first,
            LastName: last,
            Email: `${first.toLowerCase()}.${last.toLowerCase()}${1000 + i}@example.com`,
            Phone: `+1-555-${100 + (i * 37) % 900}-${1000 + (i * 91) % 9000}`,
            Department: pick(departments, i),
            JobTitle: pick(jobTitles, i),
            Team: pick(teams, i * 5),
            Manager: `${pick(firstNames, i + 4)} ${pick(lastNames, i * 2)}`,
            Location: location.city,
            Country: location.country,
            TimeZone: location.timeZone,
            HireDate: new Date(hireYear, (i * 5) % 12, 1 + (i * 3) % 28),
            BirthDate: new Date(birthYear, (i * 7) % 12, 1 + (i * 11) % 28),
            Gender: pick(genders, i * 2),
            MaritalStatus: pick(maritalStatuses, i * 3),
            EmploymentType: pick(employmentTypes, i * 7),
            Status: pick(statuses, i * 5),
            Salary: 40000 + (i % 5) * 12000 + (i * 137) % 9000,
            Bonus: 1000 + (i % 8) * 750 + (i * 53) % 500,
            PayGrade: pick(payGrades, i),
            PerformanceRating: 1 + (i * 3) % 5,
            LastReviewDate: new Date(2025, i % 12, 1 + (i * 3) % 28),
            NextReviewDate: new Date(2026, (i * 5) % 12, 1 + (i * 7) % 28),
            VacationDays: 10 + (i * 3) % 16,
            SickDays: i % 9,
            TrainingHours: 8 + (i * 7) % 60,
            ProjectsAssigned: 1 + (i * 5) % 8,
            CertificationCount: i % 6,
            OvertimeHours: (i * 13) % 40,
            TeamSize: 3 + (i * 7) % 18,
            ShiftType: pick(shiftTypes, i * 3),
            WorkMode: pick(workModes, i * 2),
            OfficeFloor: 1 + (i * 3) % 12,
            DeskNumber: `D-${100 + (i * 17) % 400}`,
            CostCenter: `CC-${1000 + (i % 8) * 10 + (i % 3)}`,
            EmergencyContact: `${pick(firstNames, i * 11 + 2)} ${last}`,
            Education: pick(educations, i * 5),
            YearsOfExperience: 2026 - hireYear + (i % 4),
            PrimarySkill: pick(skills, i * 3),
            Language: pick(languages, i * 7),
            NoticePeriodDays: [15, 30, 60, 90][i % 4]
        });
    }
    return data;
}

// 42 unique columns. Each entry is [field, headerText, width, format, textAlign].
const columnDefinitions: (string | number | null)[][] = [
    ['EmployeeID', 'Employee ID', 120, null, 'Right'],
    ['FirstName', 'First Name', 130], ['LastName', 'Last Name', 130], ['Email', 'Email', 280], ['Phone', 'Phone', 150],
    ['Department', 'Department', 130], ['JobTitle', 'Job Title', 190], ['Team', 'Team', 100], ['Manager', 'Manager', 160],
    ['Location', 'Location', 120], ['Country', 'Country', 140], ['TimeZone', 'Time Zone', 120],
    ['HireDate', 'Hire Date', 120, 'yMd', 'Right'], ['BirthDate', 'Birth Date', 120, 'yMd', 'Right'],
    ['Gender', 'Gender', 110], ['MaritalStatus', 'Marital Status', 130], ['EmploymentType', 'Employment Type', 150],
    ['Status', 'Status', 110], ['Salary', 'Salary', 110, 'C0', 'Right'], ['Bonus', 'Bonus', 100, 'C0', 'Right'],
    ['PayGrade', 'Pay Grade', 100], ['PerformanceRating', 'Performance Rating', 160, null, 'Right'],
    ['LastReviewDate', 'Last Review Date', 150, 'yMd', 'Right'], ['NextReviewDate', 'Next Review Date', 150, 'yMd', 'Right'],
    ['VacationDays', 'Vacation Days', 130, null, 'Right'], ['SickDays', 'Sick Days', 110, null, 'Right'],
    ['TrainingHours', 'Training Hours', 130, null, 'Right'], ['ProjectsAssigned', 'Projects Assigned', 150, null, 'Right'],
    ['CertificationCount', 'Certifications', 130, null, 'Right'], ['OvertimeHours', 'Overtime Hours', 140, null, 'Right'],
    ['TeamSize', 'Team Size', 110, null, 'Right'], ['ShiftType', 'Shift Type', 110], ['WorkMode', 'Work Mode', 110],
    ['OfficeFloor', 'Office Floor', 120, null, 'Right'], ['DeskNumber', 'Desk Number', 120], ['CostCenter', 'Cost Center', 120],
    ['EmergencyContact', 'Emergency Contact', 170], ['Education', 'Education', 120],
    ['YearsOfExperience', 'Years of Experience', 170, null, 'Right'], ['PrimarySkill', 'Primary Skill', 150],
    ['Language', 'Language', 110], ['NoticePeriodDays', 'Notice Period (Days)', 170, null, 'Right']
];

export function generateColumns(): ColumnModel[] {
    return columnDefinitions.map((definition: (string | number | null)[]): ColumnModel => {
        const field: string = definition[0] as string;
        const column: ColumnModel = { field: field, headerText: definition[1] as string, width: definition[2] as number };
        if (definition[3]) { column.format = definition[3] as string; }
        if (/Date$/.test(field)) { column.type = 'date'; }
        if (definition[4]) { column.textAlign = definition[4] as 'Right'; }
        if (field === 'EmployeeID') { column.isPrimaryKey = true; }
        return column;
    });
}
