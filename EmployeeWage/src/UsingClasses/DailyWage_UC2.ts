import { EmployeeAttendance } from "./PresentorAbsent_UC1";

export class DailyWage {
    private static readonly WAGE_PER_HOUR: number = 20;
    private static readonly PART_TIME_HOURS: number = 4;
    private static readonly FULL_TIME_HOURS: number = 8;

    private attendanceChecker: EmployeeAttendance;

    constructor() {
        this.attendanceChecker = new EmployeeAttendance();
    }

    public calculateDailyWage(): string {
        const attendance = this.attendanceChecker.checkAttendance();

        if (attendance.includes("Absent")) {
            return "Employee is Absent. Daily Wage: $0";
        }

        // Randomly assign Part Time or Full Time
        const empCheck: number = Math.floor(Math.random() * 2) + 1;
        let empHours: number = 0;

        switch (empCheck) {
            case 1:
                empHours = DailyWage.PART_TIME_HOURS;
                break;
            case 2:
                empHours = DailyWage.FULL_TIME_HOURS;
                break;
        }

        const dailyWage = empHours * DailyWage.WAGE_PER_HOUR;

        if (empHours === DailyWage.PART_TIME_HOURS) {
            return `Employee worked Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
        } else {
            return `Employee worked Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
        }
    }
}
