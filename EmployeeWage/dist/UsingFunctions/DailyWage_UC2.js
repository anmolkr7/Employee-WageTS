"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateDailyWage = calculateDailyWage;
const PresentorAbsent_UC1_1 = require("./PresentorAbsent_UC1");
function calculateDailyWage() {
    const WAGE_PER_HOUR = 20;
    const PART_TIME_HOURS = 4;
    const FULL_TIME_HOURS = 8;
    // First, check attendance using UC1 logic
    const attendance = (0, PresentorAbsent_UC1_1.checkEmployeeAttendance)();
    if (attendance.includes("Absent")) {
        return "Employee is Absent. Daily Wage: $0";
    }
    // If present, decide Part Time or Full Time randomly
    let empCheck = Math.floor(Math.random() * 2) + 1; // 1=Part Time, 2=Full Time
    let empHours = 0;
    switch (empCheck) {
        case 1:
            empHours = PART_TIME_HOURS;
            break;
        case 2:
            empHours = FULL_TIME_HOURS;
            break;
    }
    const dailyWage = empHours * WAGE_PER_HOUR;
    if (empHours === PART_TIME_HOURS) {
        return `Employee worked Part Time (${PART_TIME_HOURS} Hrs). Daily Wage: $${dailyWage}`;
    }
    else {
        return `Employee worked Full Time (${FULL_TIME_HOURS} Hrs). Daily Wage: $${dailyWage}`;
    }
}
