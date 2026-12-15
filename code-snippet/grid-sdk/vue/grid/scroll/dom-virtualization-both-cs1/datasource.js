define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });

    // Deterministic employee data generator. Every value is derived from the lookup arrays below.
    const firstNames = ['Alex', 'Priya', 'Chen', 'Sofia', 'Liam', 'Aisha', 'Noah', 'Mia', 'Carlos', 'Elena', 'Omar', 'Hannah'];
    const lastNames = ['Morgan', 'Nair', 'Wei', 'Rossi', 'Walker', 'Khan', 'Fischer', 'Torres', 'Silva', 'Ivanova', 'Haddad', 'Larsen', 'Patel'];
    const departments = ['Sales', 'Finance', 'Support', 'Logistics', 'Marketing', 'Engineering', 'Legal', 'Operations'];
    const jobTitles = ['Account Executive', 'Financial Analyst', 'Support Specialist', 'Logistics Coordinator', 'Marketing Manager', 'Software Engineer', 'Legal Counsel', 'Operations Lead'];
    const teams = ['Alpha', 'Bravo', 'Delta', 'Orion', 'Phoenix', 'Vertex'];
    const locations = [
        { city: 'New York', country: 'United States', timeZone: 'UTC-05:00' },
        { city: 'London', country: 'United Kingdom', timeZone: 'UTC+00:00' },
        { city: 'Berlin', country: 'Germany', timeZone: 'UTC+01:00' },
        { city: 'Mumbai', country: 'India', timeZone: 'UTC+05:30' },
        { city: 'Singapore', country: 'Singapore', timeZone: 'UTC+08:00' },
        { city: 'Sydney', country: 'Australia', timeZone: 'UTC+10:00' }
    ];
    const genders = ['Female', 'Male', 'Non-binary'];
    const maritalStatuses = ['Single', 'Married', 'Divorced'];
    const employmentTypes = ['Full-time', 'Part-time', 'Contract'];
    const statuses = ['Active', 'On Leave', 'Probation'];
    const payGrades = ['L1', 'L2', 'L3', 'L4', 'L5'];
    const shiftTypes = ['Day', 'Evening', 'Night', 'Rotational'];
    const workModes = ['On-site', 'Hybrid', 'Remote'];
    const educations = ['High School', 'Bachelor', 'Master', 'Doctorate'];
    const skills = ['JavaScript', 'Negotiation', 'Data Analysis', 'Project Planning', 'Customer Care', 'Contract Law', 'SEO', 'Forecasting'];
    const languages = ['English', 'German', 'Hindi', 'Spanish', 'French', 'Mandarin'];

    function pick(list, index) {
        return list[index % list.length];
    }

    exports.generateData = function (rowCount) {
        const data = [];
        for (let i = 1; i <= rowCount; i++) {
            const first = pick(firstNames, i * 5);
            const last = pick(lastNames, i * 3 + 1);
            const location = pick(locations, i * 7);
            const birthYear = 1960 + (i * 7) % 44;
            let hireYear = Math.max(2005, birthYear + 22);
            hireYear += (i * 5) % (2026 - hireYear);
            data.push({
                EmployeeID: 1000 + i,
                FirstName: first,
                LastName: last,
                Email: first.toLowerCase() + '.' + last.toLowerCase() + (1000 + i) + '@example.com',
                Phone: '+1-555-' + (100 + (i * 37) % 900) + '-' + (1000 + (i * 91) % 9000),
                Department: pick(departments, i),
                JobTitle: pick(jobTitles, i),
                Team: pick(teams, i * 5),
                Manager: pick(firstNames, i + 4) + ' ' + pick(lastNames, i * 2),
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
                DeskNumber: 'D-' + (100 + (i * 17) % 400),
                CostCenter: 'CC-' + (1000 + (i % 8) * 10 + (i % 3)),
                EmergencyContact: pick(firstNames, i * 11 + 2) + ' ' + last,
                Education: pick(educations, i * 5),
                YearsOfExperience: 2026 - hireYear + (i % 4),
                PrimarySkill: pick(skills, i * 3),
                Language: pick(languages, i * 7),
                NoticePeriodDays: [15, 30, 60, 90][i % 4]
            });
        }
        return data;
    };

    // 42 unique columns with explicit pixel widths.
    exports.columnDefinitions = [
        { field: 'EmployeeID', headerText: 'Employee ID', width: 120, textAlign: 'Right', isPrimaryKey: true },
        { field: 'FirstName', headerText: 'First Name', width: 130 },
        { field: 'LastName', headerText: 'Last Name', width: 130 },
        { field: 'Email', headerText: 'Email', width: 280 },
        { field: 'Phone', headerText: 'Phone', width: 150 },
        { field: 'Department', headerText: 'Department', width: 130 },
        { field: 'JobTitle', headerText: 'Job Title', width: 190 },
        { field: 'Team', headerText: 'Team', width: 100 },
        { field: 'Manager', headerText: 'Manager', width: 160 },
        { field: 'Location', headerText: 'Location', width: 120 },
        { field: 'Country', headerText: 'Country', width: 140 },
        { field: 'TimeZone', headerText: 'Time Zone', width: 120 },
        { field: 'HireDate', headerText: 'Hire Date', width: 120, type: 'date', format: 'yMd', textAlign: 'Right' },
        { field: 'BirthDate', headerText: 'Birth Date', width: 120, type: 'date', format: 'yMd', textAlign: 'Right' },
        { field: 'Gender', headerText: 'Gender', width: 110 },
        { field: 'MaritalStatus', headerText: 'Marital Status', width: 130 },
        { field: 'EmploymentType', headerText: 'Employment Type', width: 150 },
        { field: 'Status', headerText: 'Status', width: 110 },
        { field: 'Salary', headerText: 'Salary', width: 110, format: 'C0', textAlign: 'Right' },
        { field: 'Bonus', headerText: 'Bonus', width: 100, format: 'C0', textAlign: 'Right' },
        { field: 'PayGrade', headerText: 'Pay Grade', width: 100 },
        { field: 'PerformanceRating', headerText: 'Performance Rating', width: 160, textAlign: 'Right' },
        { field: 'LastReviewDate', headerText: 'Last Review Date', width: 150, type: 'date', format: 'yMd', textAlign: 'Right' },
        { field: 'NextReviewDate', headerText: 'Next Review Date', width: 150, type: 'date', format: 'yMd', textAlign: 'Right' },
        { field: 'VacationDays', headerText: 'Vacation Days', width: 130, textAlign: 'Right' },
        { field: 'SickDays', headerText: 'Sick Days', width: 110, textAlign: 'Right' },
        { field: 'TrainingHours', headerText: 'Training Hours', width: 130, textAlign: 'Right' },
        { field: 'ProjectsAssigned', headerText: 'Projects Assigned', width: 150, textAlign: 'Right' },
        { field: 'CertificationCount', headerText: 'Certifications', width: 130, textAlign: 'Right' },
        { field: 'OvertimeHours', headerText: 'Overtime Hours', width: 140, textAlign: 'Right' },
        { field: 'TeamSize', headerText: 'Team Size', width: 110, textAlign: 'Right' },
        { field: 'ShiftType', headerText: 'Shift Type', width: 110 },
        { field: 'WorkMode', headerText: 'Work Mode', width: 110 },
        { field: 'OfficeFloor', headerText: 'Office Floor', width: 120, textAlign: 'Right' },
        { field: 'DeskNumber', headerText: 'Desk Number', width: 120 },
        { field: 'CostCenter', headerText: 'Cost Center', width: 120 },
        { field: 'EmergencyContact', headerText: 'Emergency Contact', width: 170 },
        { field: 'Education', headerText: 'Education', width: 120 },
        { field: 'YearsOfExperience', headerText: 'Years of Experience', width: 170, textAlign: 'Right' },
        { field: 'PrimarySkill', headerText: 'Primary Skill', width: 150 },
        { field: 'Language', headerText: 'Language', width: 110 },
        { field: 'NoticePeriodDays', headerText: 'Notice Period (Days)', width: 170, textAlign: 'Right' }
    ];
});
