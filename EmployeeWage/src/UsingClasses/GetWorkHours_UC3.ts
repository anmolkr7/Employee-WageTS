import { DailyWage } from "./DailyWage_UC2";

export class GetWorkHours {
    private static readonly PART_TIME_HOURS: number = 4;
    private static readonly FULL_TIME_HOURS: number = 8;
    private dailyWageCalculator: DailyWage;

    constructor() {
        this.dailyWageCalculator = new DailyWage();
    }

    public getWorkHours(): number {
        const empCheck: number = Math.floor(Math.random() * 2) + 1;
        switch (empCheck) {
            case 1:
                return GetWorkHours.PART_TIME_HOURS;
            case 2:
                return GetWorkHours.FULL_TIME_HOURS;
            default:
                return 0;
        }
    }

    public calculateDailyWage(): string {
        // UC2 logic to check attendance and get daily wage
        const uc2Result: string = this.dailyWageCalculator.calculateDailyWage();

        if (uc2Result.includes("Absent")) {
            return uc2Result;
        }

        // Employee is present → calculate wage using getWorkHours
        const empHours = this.getWorkHours();
        const dailyWage = empHours * 20;

        if (empHours === 4) {
            return `Employee worked Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
        } else if (empHours === 8) {
            return `Employee worked Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
        } else {
            return `Employee worked ${empHours} Hrs. Daily Wage: $${dailyWage}`;
        }
    }
}
