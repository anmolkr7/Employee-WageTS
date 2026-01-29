import { checkEmployeeAttendance } from "./PresentorAbsent_UC1";

export function calculateDailyWage(): string {
    const WAGE_PER_HOUR: number = 20;
    const PART_TIME_HOURS: number = 4;
    const FULL_TIME_HOURS: number = 8;

    // First, check attendance using UC1 logic
    const attendance: string = checkEmployeeAttendance();
    
    if (attendance.includes("Absent")) {
        return "Employee is Absent. Daily Wage: $0";
    }

    // If present, decide Part Time or Full Time randomly
    let empCheck: number = Math.floor(Math.random() * 2) + 1; // 1=Part Time, 2=Full Time
    let empHours: number = 0;

    switch (empCheck) {
        case 1:
            empHours = PART_TIME_HOURS;
            break;
        case 2:
            empHours = FULL_TIME_HOURS;
            break;
    }

    const dailyWage: number = empHours * WAGE_PER_HOUR;

    if (empHours === PART_TIME_HOURS) {
        return `Employee worked Part Time (${PART_TIME_HOURS} Hrs). Daily Wage: $${dailyWage}`;
    } else {
        return `Employee worked Full Time (${FULL_TIME_HOURS} Hrs). Daily Wage: $${dailyWage}`;
    }
}
