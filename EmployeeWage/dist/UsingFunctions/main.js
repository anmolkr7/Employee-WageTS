"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ConditionalWage_UC5_1 = require("./ConditionalWage_UC5");
function main() {
    console.log("=== Employee Wage Computation ===\n");
    // UC1
    // console.log("UC1 - Attendance Check:");
    // console.log(checkEmployeeAttendance());
    // console.log("\n");
    // UC2
    // console.log("UC2 - Daily Wage Calculation :");
    // console.log(uc2DailyWage());
    // console.log("\n");
    // UC3
    // console.log("UC3 - Daily Wage using getWorkHours() :");
    // console.log(uc3DailyWage());
    // console.log("\n");
    // UC4
    // console.log("UC4 - Monthly Wage for 20 Working Days:");
    // console.log(calculateMonthlyWage());
    // console.log("\n");
    // UC5
    console.log("UC5 - Total Wage till 160 Working Hours or 20 Days:");
    console.log((0, ConditionalWage_UC5_1.calculateTotalWage)());
}
main();
