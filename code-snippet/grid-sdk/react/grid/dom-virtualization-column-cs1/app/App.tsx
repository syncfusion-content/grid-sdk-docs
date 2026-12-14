import * as React from 'react';
import {
    GridComponent,
    ColumnsDirective,
    ColumnDirective,
    Inject,
    DomVirtualization,
    Sort,
    Filter,
    ColumnModel
} from '@syncfusion/ej2-react-grids';

const firstNames: string[] = ['Olivia', 'Liam', 'Aiko', 'Mateus', 'Priya', 'Lukas', 'Chloe', 'Hiroshi', 'Amara', 'Ethan'];
const lastNames: string[] = ['Carter', 'Nguyen', 'Tanaka', 'Silva', 'Patel', 'Mueller', 'Dubois', 'Okafor', 'Sato', 'Brown'];
const departments: string[] = ['Engineering', 'Data and Analytics', 'Product Design', 'Finance', 'Human Resources', 'Operations', 'Customer Support', 'Sales'];
const jobTitles: string[] = ['Software Engineer', 'Data Analyst', 'UX Designer', 'Financial Analyst', 'HR Specialist', 'Operations Manager', 'Support Specialist', 'Account Executive'];
const primarySkills: string[] = ['Cloud Architecture', 'SQL and Reporting', 'User Research', 'Financial Modeling', 'Talent Acquisition', 'Supply Chain Planning', 'Customer Success', 'Enterprise Sales'];
const secondarySkills: string[] = ['DevOps', 'Machine Learning', 'Prototyping', 'Budgeting', 'Employee Relations', 'Logistics', 'Ticket Triage', 'Negotiation'];
const jobLevels: string[] = ['Associate', 'Specialist', 'Senior', 'Lead', 'Manager', 'Director'];
const bonusPercents: number[] = [5, 8, 10, 12, 15, 18];

interface Location {
    city: string;
    state: string;
    country: string;
    timeZone: string;
    currency: string;
    language: string;
    baseSalary: number;
}

const locations: Location[] = [
    { city: 'Seattle', state: 'Washington', country: 'United States', timeZone: 'America/Los_Angeles', currency: 'USD', language: 'English', baseSalary: 118000 },
    { city: 'Toronto', state: 'Ontario', country: 'Canada', timeZone: 'America/Toronto', currency: 'CAD', language: 'English', baseSalary: 112000 },
    { city: 'Berlin', state: 'Berlin', country: 'Germany', timeZone: 'Europe/Berlin', currency: 'EUR', language: 'German', baseSalary: 82000 },
    { city: 'Paris', state: 'Ile-de-France', country: 'France', timeZone: 'Europe/Paris', currency: 'EUR', language: 'French', baseSalary: 78000 },
    { city: 'Tokyo', state: 'Tokyo', country: 'Japan', timeZone: 'Asia/Tokyo', currency: 'JPY', language: 'Japanese', baseSalary: 9800000 },
    { city: 'Sao Paulo', state: 'Sao Paulo', country: 'Brazil', timeZone: 'America/Sao_Paulo', currency: 'BRL', language: 'Portuguese', baseSalary: 290000 },
    { city: 'Mumbai', state: 'Maharashtra', country: 'India', timeZone: 'Asia/Kolkata', currency: 'INR', language: 'Hindi', baseSalary: 2400000 },
    { city: 'Sydney', state: 'New South Wales', country: 'Australia', timeZone: 'Australia/Sydney', currency: 'AUD', language: 'English', baseSalary: 135000 }
];

const referenceDate: Date = new Date(2025, 5, 30);

function personName(id: number): string {
    return `${firstNames[id % 10]} ${lastNames[Math.floor(id / 10) % 10]}`;
}

function generateEmployees(count: number): Object[] {
    const rows: Object[] = [];
    for (let i = 1; i <= count; i++) {
        const loc = locations[i % locations.length];
        const dept = i % departments.length;
        const lvl = i % jobLevels.length;
        const first = firstNames[i % 10];
        const last = lastNames[Math.floor(i / 10) % 10];
        const birth = new Date(1965 + (i * 7) % 25, (i * 5) % 12, 1 + (i * 11) % 28);
        const hire = new Date(birth.getFullYear() + 23 + (i % 8), (i * 3) % 12, 1 + (i * 13) % 28);
        const lastReview = new Date(2024, (i * 5) % 12, 1 + (i * 7) % 28);
        const annualLeave = 20 + lvl;
        const salary = Math.round(loc.baseSalary * (1 + lvl * 0.2) / 100) * 100;
        rows.push({
            EmployeeID: 1000 + i,
            FirstName: first,
            LastName: last,
            BirthDate: birth,
            HireDate: hire,
            YearsOfService: Math.floor((referenceDate.getTime() - hire.getTime()) / (365.25 * 86400000)),
            PayGrade: `PG-${10 + lvl}`,
            JobLevel: jobLevels[lvl],
            Department: departments[dept],
            JobTitle: jobTitles[dept],
            EmploymentType: i % 10 === 9 ? 'Contract' : 'Full-time',
            WorkLocation: loc.city,
            StateRegion: loc.state,
            Country: loc.country,
            TimeZone: loc.timeZone,
            WorkEmail: `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`,
            ManagerName: personName(((i + 4) % 10) + 1),
            TeamName: `${departments[dept]} Team ${['Alpha', 'Beta', 'Gamma'][i % 3]}`,
            CostCenter: `CC-${1000 + dept * 10 + i % 3}`,
            BaseSalary: salary,
            CurrencyCode: loc.currency,
            BonusPercent: bonusPercents[lvl],
            BonusAmount: Math.round(salary * bonusPercents[lvl] / 100),
            StockOptions: lvl * 250,
            AnnualLeaveDays: annualLeave,
            SickLeaveDays: 5 + i % 4,
            RemainingLeaveDays: annualLeave - (i * 3) % 12,
            WorkingHoursPerWeek: i % 5 === 0 ? 37.5 : 40,
            RemoteWorkDays: [0, 1, 2, 3, 5][i % 5],
            PerformanceRating: [3.0, 3.5, 4.0, 4.5, 5.0][(i * 2) % 5],
            LastReviewDate: lastReview,
            NextReviewDate: new Date(lastReview.getTime() + 365 * 86400000),
            LastPromotionDate: new Date(hire.getFullYear() + 1 + i % 4, hire.getMonth(), hire.getDate()),
            TrainingHours: 8 + (i * 5) % 40,
            TrainingBudget: (lvl + 1) * 1000,
            CertificationCount: i % 4,
            PrimarySkill: primarySkills[dept],
            SecondarySkill: secondarySkills[dept],
            ProjectsCompleted: 1 + (i * 3) % 12,
            OnTimeDeliveryPercent: 80 + (i * 7) % 20,
            CustomerSatisfactionScore: Math.round((3.8 + ((i * 3) % 12) / 10) * 10) / 10,
            OfficeFloor: 1 + i % 12,
            DeskCode: `${String.fromCharCode(65 + i % 6)}-${100 + (i * 17) % 200}`,
            ParkingSpace: `P${1 + i % 3}-${10 + i % 40}`,
            BadgeStatus: ['Active', 'Active', 'Active', 'On leave'][i % 4],
            EmergencyContactName: personName(i > 50 ? i - 50 : i + 50),
            EmergencyContactRelation: ['Spouse', 'Parent', 'Sibling', 'Friend'][i % 4],
            HealthInsurancePlan: ['Standard PPO', 'Plus HMO', 'Basic HDHP', 'Family Plus'][i % 4],
            RetirementPlanEnrollment: i % 5 === 0 ? 'Not enrolled' : 'Enrolled',
            PrimaryLanguage: loc.language
        });
    }
    return rows;
}

const columns: ColumnModel[] = [
    { field: 'EmployeeID', headerText: 'Employee ID', width: 130, textAlign: 'Right', isPrimaryKey: true, type: 'number' },
    { field: 'FirstName', headerText: 'First Name', width: 140 },
    { field: 'LastName', headerText: 'Last Name', width: 140 },
    { field: 'BirthDate', headerText: 'Birth Date', width: 150, type: 'date', format: 'yMd' },
    { field: 'HireDate', headerText: 'Hire Date', width: 150, type: 'date', format: 'yMd' },
    { field: 'YearsOfService', headerText: 'Years of Service', width: 150, textAlign: 'Right', type: 'number' },
    { field: 'PayGrade', headerText: 'Pay Grade', width: 130 },
    { field: 'JobLevel', headerText: 'Job Level', width: 140 },
    { field: 'Department', headerText: 'Department', width: 190 },
    { field: 'JobTitle', headerText: 'Job Title', width: 190 },
    { field: 'EmploymentType', headerText: 'Employment Type', width: 160 },
    { field: 'WorkLocation', headerText: 'Work Location', width: 150 },
    { field: 'StateRegion', headerText: 'State / Region', width: 170 },
    { field: 'Country', headerText: 'Country', width: 160 },
    { field: 'TimeZone', headerText: 'Time Zone', width: 190 },
    { field: 'WorkEmail', headerText: 'Work Email', width: 260 },
    { field: 'ManagerName', headerText: 'Manager', width: 160 },
    { field: 'TeamName', headerText: 'Team', width: 220 },
    { field: 'CostCenter', headerText: 'Cost Center', width: 150 },
    { field: 'BaseSalary', headerText: 'Base Salary', width: 150, textAlign: 'Right', type: 'number', format: 'N0' },
    { field: 'CurrencyCode', headerText: 'Currency', width: 120 },
    { field: 'BonusPercent', headerText: 'Bonus %', width: 120, textAlign: 'Right', type: 'number' },
    { field: 'BonusAmount', headerText: 'Bonus Amount', width: 150, textAlign: 'Right', type: 'number', format: 'N0' },
    { field: 'StockOptions', headerText: 'Stock Options', width: 150, textAlign: 'Right', type: 'number' },
    { field: 'AnnualLeaveDays', headerText: 'Annual Leave (days)', width: 180, textAlign: 'Right', type: 'number' },
    { field: 'SickLeaveDays', headerText: 'Sick Leave (days)', width: 170, textAlign: 'Right', type: 'number' },
    { field: 'RemainingLeaveDays', headerText: 'Remaining Leave (days)', width: 210, textAlign: 'Right', type: 'number' },
    { field: 'WorkingHoursPerWeek', headerText: 'Hours per Week', width: 160, textAlign: 'Right', type: 'number' },
    { field: 'RemoteWorkDays', headerText: 'Remote Days per Week', width: 210, textAlign: 'Right', type: 'number' },
    { field: 'PerformanceRating', headerText: 'Performance Rating', width: 180, textAlign: 'Right', type: 'number', format: 'N1' },
    { field: 'LastReviewDate', headerText: 'Last Review', width: 150, type: 'date', format: 'yMd' },
    { field: 'NextReviewDate', headerText: 'Next Review', width: 150, type: 'date', format: 'yMd' },
    { field: 'LastPromotionDate', headerText: 'Last Promotion', width: 160, type: 'date', format: 'yMd' },
    { field: 'TrainingHours', headerText: 'Training Hours', width: 150, textAlign: 'Right', type: 'number' },
    { field: 'TrainingBudget', headerText: 'Training Budget', width: 160, textAlign: 'Right', type: 'number', format: 'N0' },
    { field: 'CertificationCount', headerText: 'Certifications', width: 150, textAlign: 'Right', type: 'number' },
    { field: 'PrimarySkill', headerText: 'Primary Skill', width: 200 },
    { field: 'SecondarySkill', headerText: 'Secondary Skill', width: 180 },
    { field: 'ProjectsCompleted', headerText: 'Projects Completed', width: 180, textAlign: 'Right', type: 'number' },
    { field: 'OnTimeDeliveryPercent', headerText: 'On-Time Delivery %', width: 200, textAlign: 'Right', type: 'number' },
    { field: 'CustomerSatisfactionScore', headerText: 'Customer Satisfaction', width: 200, textAlign: 'Right', type: 'number', format: 'N1' },
    { field: 'OfficeFloor', headerText: 'Office Floor', width: 130, textAlign: 'Right', type: 'number' },
    { field: 'DeskCode', headerText: 'Desk', width: 130 },
    { field: 'ParkingSpace', headerText: 'Parking Space', width: 150 },
    { field: 'BadgeStatus', headerText: 'Badge Status', width: 150 },
    { field: 'EmergencyContactName', headerText: 'Emergency Contact', width: 190 },
    { field: 'EmergencyContactRelation', headerText: 'Contact Relation', width: 180 },
    { field: 'HealthInsurancePlan', headerText: 'Health Plan', width: 170 },
    { field: 'RetirementPlanEnrollment', headerText: 'Retirement Plan', width: 180 },
    { field: 'PrimaryLanguage', headerText: 'Primary Language', width: 180 }
];

const data = generateEmployees(100);

function App() {
    return (
        <div style={{ padding: '20px' }}>
            <GridComponent
                dataSource={data}
                height={450}
                enableDomVirtualization={true}
                domVirtualizationSettings={{ virtualDomType: 'Column', columnBuffer: 5 }}
                allowSorting={true}
                allowFiltering={true}
            >
                <ColumnsDirective>
                    {columns.map((column) => (
                        <ColumnDirective key={column.field} {...column} />
                    ))}
                </ColumnsDirective>
                <Inject services={[DomVirtualization, Sort, Filter]} />
            </GridComponent>
        </div>
    );
}

export default App;
