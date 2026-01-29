"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWorkHours = getWorkHours;
exports.calculateDailyWage = calculateDailyWage;
const DailyWage_UC2_1 = require("./DailyWage_UC2");
// Function to get work hours (refactor)
function getWorkHours() {
    const PART_TIME_HOURS = 4;
    const FULL_TIME_HOURS = 8;
    // Randomly select 1 = Part Time, 2 = Full Time
    const empCheck = Math.floor(Math.random() * 2) + 1;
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
function calculateDailyWage() {
    const uc2Result = (0, DailyWage_UC2_1.calculateDailyWage)();
    // If Employee is absent, just return that
    if (uc2Result.includes("Absent")) {
        return uc2Result;
    }
    // Employee is present → calculate daily wage using getWorkHours()
    const WAGE_PER_HOUR = 20;
    const empHours = getWorkHours();
    const dailyWage = empHours * WAGE_PER_HOUR;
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
