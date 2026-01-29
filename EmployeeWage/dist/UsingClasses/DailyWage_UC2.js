"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyWage = void 0;
const PresentorAbsent_UC1_1 = require("./PresentorAbsent_UC1");
class DailyWage {
    constructor() {
        this.attendanceChecker = new PresentorAbsent_UC1_1.EmployeeAttendance();
    }
    calculateDailyWage() {
        const attendance = this.attendanceChecker.checkAttendance();
        if (attendance.includes("Absent")) {
            return "Employee is Absent. Daily Wage: $0";
        }
        // Randomly assign Part Time or Full Time
        const empCheck = Math.floor(Math.random() * 2) + 1;
        let empHours = 0;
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
        }
        else {
            return `Employee worked Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
        }
    }
}
exports.DailyWage = DailyWage;
DailyWage.WAGE_PER_HOUR = 20;
DailyWage.PART_TIME_HOURS = 4;
DailyWage.FULL_TIME_HOURS = 8;
