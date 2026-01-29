"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateMonthlyWage = calculateMonthlyWage;
const GetWorkHours_UC3_1 = require("./GetWorkHours_UC3");
// UC4: Calculate Monthly Wage based on UC3
function calculateMonthlyWage() {
    const WORKING_DAYS = 20;
    const WAGE_PER_HOUR = 20;
    let totalWage = 0;
    let dailyRecords = [];
    for (let day = 1; day <= WORKING_DAYS; day++) {
        // Get daily work hours using UC3's getWorkHours
        const empHours = (0, GetWorkHours_UC3_1.getWorkHours)();
        const dailyWage = empHours * WAGE_PER_HOUR;
        totalWage += dailyWage;
        if (empHours === 0) {
            dailyRecords.push(`Day ${day}: Absent. Daily Wage: $0`);
        }
        else if (empHours === 4) {
            dailyRecords.push(`Day ${day}: Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
        }
        else if (empHours === 8) {
            dailyRecords.push(`Day ${day}: Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
        }
    }
    // Return detailed daily records and total monthly wage
    return (dailyRecords.join("\n") +
        `\n\nTotal Monthly Wage for ${WORKING_DAYS} days: $${totalWage}`);
}
