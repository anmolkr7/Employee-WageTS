import { GetWorkHours } from "./GetWorkHours_UC3";

export class ConditionalWage {
    private static readonly MAX_WORKING_DAYS: number = 20;
    private static readonly MAX_WORKING_HOURS: number = 160;
    private static readonly WAGE_PER_HOUR: number = 20;
    private getWorkHoursCalculator: GetWorkHours;

    constructor() {
        this.getWorkHoursCalculator = new GetWorkHours();
    }

    public calculateTotalWage(): string {
        let totalHours = 0;
        let totalDays = 0;
        let totalWage = 0;
        let dailyRecords: string[] = [];

        while (totalHours < ConditionalWage.MAX_WORKING_HOURS && totalDays < ConditionalWage.MAX_WORKING_DAYS) {
            totalDays++;
            const empHours = this.getWorkHoursCalculator.getWorkHours();
            const dailyWage = empHours * ConditionalWage.WAGE_PER_HOUR;

            totalHours += empHours;
            totalWage += dailyWage;

            if (empHours === 0) {
                dailyRecords.push(`Day ${totalDays}: Absent. Daily Wage: $0`);
            } else if (empHours === 4) {
                dailyRecords.push(`Day ${totalDays}: Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
            } else if (empHours === 8) {
                dailyRecords.push(`Day ${totalDays}: Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
            }
        }

        return (
            dailyRecords.join("\n") +
            `\n\nTotal Working Days: ${totalDays}, Total Hours: ${totalHours}, Total Wage: $${totalWage}`
        );
    }
}
