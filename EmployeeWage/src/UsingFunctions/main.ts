import { checkEmployeeAttendance } from "./PresentorAbsent_UC1";
import { calculateDailyWage as uc2DailyWage } from "./DailyWage_UC2";
import { calculateDailyWage as uc3DailyWage } from "./GetWorkHours_UC3";
import { calculateMonthlyWage } from "./MonthlyWage_UC4";
import { calculateTotalWage } from "./ConditionalWage_UC5";

function main(): void {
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
    console.log(calculateTotalWage());
}

main();
