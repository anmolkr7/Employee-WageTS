"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeAttendance = void 0;
class EmployeeAttendance {
    checkAttendance() {
        const empCheck = Math.floor(Math.random() * 2);
        if (empCheck === EmployeeAttendance.IS_PRESENT) {
            return "Employee is Present";
        }
        else {
            return "Employee is Absent";
        }
    }
}
exports.EmployeeAttendance = EmployeeAttendance;
EmployeeAttendance.IS_PRESENT = 1;
