"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const DailyWage_UC2_1 = require("./DailyWage_UC2");
function main() {
    console.log("=== Employee Wage Computation (Classes) ===\n");
    // UC1
    // const uc1 = new EmployeeAttendance();
    // console.log("UC1 - Attendance Check:");
    // console.log(uc1.checkAttendance());
    // console.log("\n");
    // UC2
    const uc2 = new DailyWage_UC2_1.DailyWage();
    console.log("UC2 - Daily Wage Calculation:");
    console.log(uc2.calculateDailyWage());
    console.log("\n");
    // UC3
    // const uc3 = new GetWorkHours();
    // console.log("UC3 - Daily Wage using getWorkHours():");
    // console.log(uc3.calculateDailyWage());
    // console.log("\n");
    // UC4
    // const uc4 = new MonthlyWage();
    // console.log("UC4 - Monthly Wage for 20 Working Days:");
    // console.log(uc4.calculateMonthlyWage());
    // console.log("\n");
    // UC5
    // const uc5 = new ConditionalWage();
    // console.log("UC5 - Total Wage till 160 Working Hours or 20 Days:");
    // console.log(uc5.calculateTotalWage());
}
main();
