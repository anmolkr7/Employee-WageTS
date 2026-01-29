import { GetWorkHours } from "./GetWorkHours_UC3";

export class MonthlyWage {
    private static readonly WAGE_PER_HOUR: number = 20;
    private static readonly WORKING_DAYS: number = 20;
    private getWorkHoursCalculator: GetWorkHours;

    constructor() {
        this.getWorkHoursCalculator = new GetWorkHours();
    }

    public calculateMonthlyWage(): string {
        let totalWage: number = 0;
        let dailyRecords: string[] = [];

        for (let day = 1; day <= MonthlyWage.WORKING_DAYS; day++) {
            const empHours = this.getWorkHoursCalculator.getWorkHours();
            const dailyWage = empHours * MonthlyWage.WAGE_PER_HOUR;
            totalWage += dailyWage;

            if (empHours === 0) {
                dailyRecords.push(`Day ${day}: Absent. Daily Wage: $0`);
            } else if (empHours === 4) {
                dailyRecords.push(`Day ${day}: Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
            } else if (empHours === 8) {
                dailyRecords.push(`Day ${day}: Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
            }
        }

        return dailyRecords.join("\n") + `\n\nTotal Monthly Wage for ${MonthlyWage.WORKING_DAYS} days: $${totalWage}`;
    }
}
