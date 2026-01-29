"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTotalWage = calculateTotalWage;
const GetWorkHours_UC3_1 = require("./GetWorkHours_UC3");
function calculateTotalWage() {
    const MAX_WORKING_DAYS = 20;
    const MAX_WORKING_HOURS = 160;
    const WAGE_PER_HOUR = 20;
    let totalHours = 0;
    let totalDays = 0;
    let totalWage = 0;
    let dailyRecords = [];
    while (totalHours < MAX_WORKING_HOURS && totalDays < MAX_WORKING_DAYS) {
        totalDays++;
        const empHours = (0, GetWorkHours_UC3_1.getWorkHours)();
        const dailyWage = empHours * WAGE_PER_HOUR;
        totalHours += empHours;
        totalWage += dailyWage;
        if (empHours === 0) {
            dailyRecords.push(`Day ${totalDays}: Absent. Daily Wage: $0`);
        }
        else if (empHours === 4) {
            dailyRecords.push(`Day ${totalDays}: Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
        }
        else if (empHours === 8) {
            dailyRecords.push(`Day ${totalDays}: Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
        }
    }
    return (dailyRecords.join("\n") +
        `\n\nTotal Working Days: ${totalDays}, Total Hours: ${totalHours}, Total Wage: $${totalWage}`);
}
