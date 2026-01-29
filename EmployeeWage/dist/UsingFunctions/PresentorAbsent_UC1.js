"use strict";
// UC1: Ability to Check Employee is Present or Absent
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkEmployeeAttendance = checkEmployeeAttendance;
function checkEmployeeAttendance() {
    const IS_PRESENT = 1;
    let empCheck = Math.floor(Math.random() * 2);
    if (empCheck === IS_PRESENT) {
        return "Employee is Present";
    }
    else {
        return "Employee is Absent";
    }
}
