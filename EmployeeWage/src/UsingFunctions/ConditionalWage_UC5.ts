import { getWorkHours } from "./GetWorkHours_UC3";

export function calculateTotalWage(): string {
    const MAX_WORKING_DAYS: number = 20;
    const MAX_WORKING_HOURS: number = 160;
    const WAGE_PER_HOUR: number = 20;

    let totalHours: number = 0;
    let totalDays: number = 0;
    let totalWage: number = 0;
    let dailyRecords: string[] = [];

    while (totalHours < MAX_WORKING_HOURS && totalDays < MAX_WORKING_DAYS) {
        totalDays++;
        const empHours: number = getWorkHours();
        const dailyWage: number = empHours * WAGE_PER_HOUR;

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
