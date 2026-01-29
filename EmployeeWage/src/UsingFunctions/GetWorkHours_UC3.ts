import { calculateDailyWage as uc2CalculateDailyWage } from "./DailyWage_UC2";

// Function to get work hours (refactor)
export function getWorkHours(): number {
    const PART_TIME_HOURS: number = 4;
    const FULL_TIME_HOURS: number = 8;

    // Randomly select 1 = Part Time, 2 = Full Time
    const empCheck: number = Math.floor(Math.random() * 2) + 1;

    switch (empCheck) {
        case 1:
            return PART_TIME_HOURS;
        case 2:
            return FULL_TIME_HOURS;
        default:
            return 0;
    }
}

// UC3
export function calculateDailyWage(): string {
    
    const uc2Result: string = uc2CalculateDailyWage();

    // If Employee is absent, just return that
    if (uc2Result.includes("Absent")) {
        return uc2Result;
    }

    // Employee is present → calculate daily wage using getWorkHours()
    const WAGE_PER_HOUR: number = 20;
    const empHours: number = getWorkHours();
    const dailyWage: number = empHours * WAGE_PER_HOUR;

    if (empHours === 4) {
        return `Employee worked Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
    } else if (empHours === 8) {
        return `Employee worked Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
    } else {
        return `Employee worked ${empHours} Hrs. Daily Wage: $${dailyWage}`;
    }
}
