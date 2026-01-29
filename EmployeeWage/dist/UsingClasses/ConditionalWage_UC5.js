"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConditionalWage = void 0;
const GetWorkHours_UC3_1 = require("./GetWorkHours_UC3");
class ConditionalWage {
    constructor() {
        this.getWorkHoursCalculator = new GetWorkHours_UC3_1.GetWorkHours();
    }
    calculateTotalWage() {
        let totalHours = 0;
        let totalDays = 0;
        let totalWage = 0;
        let dailyRecords = [];
        while (totalHours < ConditionalWage.MAX_WORKING_HOURS && totalDays < ConditionalWage.MAX_WORKING_DAYS) {
            totalDays++;
            const empHours = this.getWorkHoursCalculator.getWorkHours();
            const dailyWage = empHours * ConditionalWage.WAGE_PER_HOUR;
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
}
exports.ConditionalWage = ConditionalWage;
ConditionalWage.MAX_WORKING_DAYS = 20;
ConditionalWage.MAX_WORKING_HOURS = 160;
ConditionalWage.WAGE_PER_HOUR = 20;
