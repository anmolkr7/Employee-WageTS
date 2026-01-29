"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetWorkHours = void 0;
const DailyWage_UC2_1 = require("./DailyWage_UC2");
class GetWorkHours {
    constructor() {
        this.dailyWageCalculator = new DailyWage_UC2_1.DailyWage();
    }
    getWorkHours() {
        const empCheck = Math.floor(Math.random() * 2) + 1;
        switch (empCheck) {
            case 1:
                return GetWorkHours.PART_TIME_HOURS;
            case 2:
                return GetWorkHours.FULL_TIME_HOURS;
            default:
                return 0;
        }
    }
    calculateDailyWage() {
        // UC2 logic to check attendance and get daily wage
        const uc2Result = this.dailyWageCalculator.calculateDailyWage();
        if (uc2Result.includes("Absent")) {
            return uc2Result;
        }
        // Employee is present → calculate wage using getWorkHours
        const empHours = this.getWorkHours();
        const dailyWage = empHours * 20;
        if (empHours === 4) {
            return `Employee worked Part Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
        }
        else if (empHours === 8) {
            return `Employee worked Full Time (${empHours} Hrs). Daily Wage: $${dailyWage}`;
        }
        else {
            return `Employee worked ${empHours} Hrs. Daily Wage: $${dailyWage}`;
        }
    }
}
exports.GetWorkHours = GetWorkHours;
GetWorkHours.PART_TIME_HOURS = 4;
GetWorkHours.FULL_TIME_HOURS = 8;
