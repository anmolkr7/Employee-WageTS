"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonthlyWage = void 0;
const GetWorkHours_UC3_1 = require("./GetWorkHours_UC3");
class MonthlyWage {
    constructor() {
        this.getWorkHoursCalculator = new GetWorkHours_UC3_1.GetWorkHours();
    }
    calculateMonthlyWage() {
        let totalWage = 0;
        let dailyRecords = [];
        for (let day = 1; day <= MonthlyWage.WORKING_DAYS; day++) {
            const empHours = this.getWorkHoursCalculator.getWorkHours();
            const dailyWage = empHours * MonthlyWage.WAGE_PER_HOUR;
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
        return dailyRecords.join("\n") + `\n\nTotal Monthly Wage for ${MonthlyWage.WORKING_DAYS} days: $${totalWage}`;
    }
}
exports.MonthlyWage = MonthlyWage;
MonthlyWage.WAGE_PER_HOUR = 20;
MonthlyWage.WORKING_DAYS = 20;
