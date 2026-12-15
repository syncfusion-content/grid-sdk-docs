<template>
  <div id="app" style="padding: 20px">
    <ejs-grid :dataSource='data'
              :height='450'
              :enableDomVirtualization='true'
              :domVirtualizationSettings='domVirtualizationSettings'
              :allowSorting='true'
              :allowFiltering='true'>
      <e-columns>
        <e-column field='EmployeeID' headerText='Employee ID' width='130' textAlign='Right' type='number' :isPrimaryKey='true'></e-column>
        <e-column field='FirstName' headerText='First Name' width='140'></e-column>
        <e-column field='LastName' headerText='Last Name' width='140'></e-column>
        <e-column field='BirthDate' headerText='Birth Date' width='150' type='date' format='yMd'></e-column>
        <e-column field='HireDate' headerText='Hire Date' width='150' type='date' format='yMd'></e-column>
        <e-column field='YearsOfService' headerText='Years of Service' width='150' textAlign='Right' type='number'></e-column>
        <e-column field='PayGrade' headerText='Pay Grade' width='130'></e-column>
        <e-column field='JobLevel' headerText='Job Level' width='140'></e-column>
        <e-column field='Department' headerText='Department' width='190'></e-column>
        <e-column field='JobTitle' headerText='Job Title' width='190'></e-column>
        <e-column field='EmploymentType' headerText='Employment Type' width='160'></e-column>
        <e-column field='WorkLocation' headerText='Work Location' width='150'></e-column>
        <e-column field='StateRegion' headerText='State / Region' width='170'></e-column>
        <e-column field='Country' headerText='Country' width='160'></e-column>
        <e-column field='TimeZone' headerText='Time Zone' width='190'></e-column>
        <e-column field='WorkEmail' headerText='Work Email' width='260'></e-column>
        <e-column field='ManagerName' headerText='Manager' width='160'></e-column>
        <e-column field='TeamName' headerText='Team' width='220'></e-column>
        <e-column field='CostCenter' headerText='Cost Center' width='150'></e-column>
        <e-column field='BaseSalary' headerText='Base Salary' width='150' textAlign='Right' type='number' format='N0'></e-column>
        <e-column field='CurrencyCode' headerText='Currency' width='120'></e-column>
        <e-column field='BonusPercent' headerText='Bonus %' width='120' textAlign='Right' type='number'></e-column>
        <e-column field='BonusAmount' headerText='Bonus Amount' width='150' textAlign='Right' type='number' format='N0'></e-column>
        <e-column field='StockOptions' headerText='Stock Options' width='150' textAlign='Right' type='number'></e-column>
        <e-column field='AnnualLeaveDays' headerText='Annual Leave (days)' width='180' textAlign='Right' type='number'></e-column>
        <e-column field='SickLeaveDays' headerText='Sick Leave (days)' width='170' textAlign='Right' type='number'></e-column>
        <e-column field='RemainingLeaveDays' headerText='Remaining Leave (days)' width='210' textAlign='Right' type='number'></e-column>
        <e-column field='WorkingHoursPerWeek' headerText='Hours per Week' width='160' textAlign='Right' type='number'></e-column>
        <e-column field='RemoteWorkDays' headerText='Remote Days per Week' width='210' textAlign='Right' type='number'></e-column>
        <e-column field='PerformanceRating' headerText='Performance Rating' width='180' textAlign='Right' type='number' format='N1'></e-column>
        <e-column field='LastReviewDate' headerText='Last Review' width='150' type='date' format='yMd'></e-column>
        <e-column field='NextReviewDate' headerText='Next Review' width='150' type='date' format='yMd'></e-column>
        <e-column field='LastPromotionDate' headerText='Last Promotion' width='160' type='date' format='yMd'></e-column>
        <e-column field='TrainingHours' headerText='Training Hours' width='150' textAlign='Right' type='number'></e-column>
        <e-column field='TrainingBudget' headerText='Training Budget' width='160' textAlign='Right' type='number' format='N0'></e-column>
        <e-column field='CertificationCount' headerText='Certifications' width='150' textAlign='Right' type='number'></e-column>
        <e-column field='PrimarySkill' headerText='Primary Skill' width='200'></e-column>
        <e-column field='SecondarySkill' headerText='Secondary Skill' width='180'></e-column>
        <e-column field='ProjectsCompleted' headerText='Projects Completed' width='180' textAlign='Right' type='number'></e-column>
        <e-column field='OnTimeDeliveryPercent' headerText='On-Time Delivery %' width='200' textAlign='Right' type='number'></e-column>
        <e-column field='CustomerSatisfactionScore' headerText='Customer Satisfaction' width='200' textAlign='Right' type='number' format='N1'></e-column>
        <e-column field='OfficeFloor' headerText='Office Floor' width='130' textAlign='Right' type='number'></e-column>
        <e-column field='DeskCode' headerText='Desk' width='130'></e-column>
        <e-column field='ParkingSpace' headerText='Parking Space' width='150'></e-column>
        <e-column field='BadgeStatus' headerText='Badge Status' width='150'></e-column>
        <e-column field='EmergencyContactName' headerText='Emergency Contact' width='190'></e-column>
        <e-column field='EmergencyContactRelation' headerText='Contact Relation' width='180'></e-column>
        <e-column field='HealthInsurancePlan' headerText='Health Plan' width='170'></e-column>
        <e-column field='RetirementPlanEnrollment' headerText='Retirement Plan' width='180'></e-column>
        <e-column field='PrimaryLanguage' headerText='Primary Language' width='180'></e-column>
      </e-columns>
    </ejs-grid>
  </div>
</template>

<script>
import { GridComponent, ColumnsDirective, ColumnDirective, DomVirtualization, Sort, Filter } from "@syncfusion/ej2-vue-grids";

const firstNames = ['Olivia', 'Liam', 'Aiko', 'Mateus', 'Priya', 'Lukas', 'Chloe', 'Hiroshi', 'Amara', 'Ethan'];
const lastNames = ['Carter', 'Nguyen', 'Tanaka', 'Silva', 'Patel', 'Mueller', 'Dubois', 'Okafor', 'Sato', 'Brown'];
const departments = ['Engineering', 'Data and Analytics', 'Product Design', 'Finance', 'Human Resources', 'Operations', 'Customer Support', 'Sales'];
const jobTitles = ['Software Engineer', 'Data Analyst', 'UX Designer', 'Financial Analyst', 'HR Specialist', 'Operations Manager', 'Support Specialist', 'Account Executive'];
const primarySkills = ['Cloud Architecture', 'SQL and Reporting', 'User Research', 'Financial Modeling', 'Talent Acquisition', 'Supply Chain Planning', 'Customer Success', 'Enterprise Sales'];
const secondarySkills = ['DevOps', 'Machine Learning', 'Prototyping', 'Budgeting', 'Employee Relations', 'Logistics', 'Ticket Triage', 'Negotiation'];
const jobLevels = ['Associate', 'Specialist', 'Senior', 'Lead', 'Manager', 'Director'];
const bonusPercents = [5, 8, 10, 12, 15, 18];

const locations = [
  { city: 'Seattle', state: 'Washington', country: 'United States', timeZone: 'America/Los_Angeles', currency: 'USD', language: 'English', baseSalary: 118000 },
  { city: 'Toronto', state: 'Ontario', country: 'Canada', timeZone: 'America/Toronto', currency: 'CAD', language: 'English', baseSalary: 112000 },
  { city: 'Berlin', state: 'Berlin', country: 'Germany', timeZone: 'Europe/Berlin', currency: 'EUR', language: 'German', baseSalary: 82000 },
  { city: 'Paris', state: 'Ile-de-France', country: 'France', timeZone: 'Europe/Paris', currency: 'EUR', language: 'French', baseSalary: 78000 },
  { city: 'Tokyo', state: 'Tokyo', country: 'Japan', timeZone: 'Asia/Tokyo', currency: 'JPY', language: 'Japanese', baseSalary: 9800000 },
  { city: 'Sao Paulo', state: 'Sao Paulo', country: 'Brazil', timeZone: 'America/Sao_Paulo', currency: 'BRL', language: 'Portuguese', baseSalary: 290000 },
  { city: 'Mumbai', state: 'Maharashtra', country: 'India', timeZone: 'Asia/Kolkata', currency: 'INR', language: 'Hindi', baseSalary: 2400000 },
  { city: 'Sydney', state: 'New South Wales', country: 'Australia', timeZone: 'Australia/Sydney', currency: 'AUD', language: 'English', baseSalary: 135000 }
];

const referenceDate = new Date(2025, 5, 30);

function personName(id) {
  return `${firstNames[id % 10]} ${lastNames[Math.floor(id / 10) % 10]}`;
}

function generateEmployees(count) {
  const rows = [];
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

export default {
  name: "App",
  components: {
    "ejs-grid": GridComponent,
    "e-columns": ColumnsDirective,
    "e-column": ColumnDirective
  },
  data() {
    return {
      data: generateEmployees(100),
      domVirtualizationSettings: {
        virtualDomType: 'Column',
        columnBuffer: 5
      }
    };
  },
  provide: {
    grid: [DomVirtualization, Sort, Filter]
  }
}
</script>

<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
