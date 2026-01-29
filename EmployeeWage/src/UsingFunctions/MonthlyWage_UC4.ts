import { calculateDailyWage as uc3DailyWage, getWorkHours } from "./GetWorkHours_UC3";

// UC4: Calculate Monthly Wage based on UC3
export function calculateMonthlyWage(): string {
    const WORKING_DAYS: number = 20;
    const WAGE_PER_HOUR: number = 20;

    let totalWage: number = 0;
    let dailyRecords: string[] = [];

    for (let day: number = 1; day <= WORKING_DAYS; day++) {
        // Get daily work hours using UC3's getWorkHours
        const empHours: number = getWorkHours();
        const dailyWage: number = empHours * WAGE_PER_HOUR;
        totalWage += dailyWage;

        if (empHours === 0) {
            dailyRecords.push(`Day ${day}: Absent. Daily Wage: $0`);
        } else if (empHours === 4) {
            dailyRecords.push(`Day ${day}: Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
        } else if (empHours === 8) {
            dailyRecords.push(`Day ${day}: Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`);
        }
    }

    // Return detailed daily records and total monthly wage
    return (
        dailyRecords.join("\n") +
        `\n\nTotal Monthly Wage for ${WORKING_DAYS} days: $${totalWage}`
    );
}
