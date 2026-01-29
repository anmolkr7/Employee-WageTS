// UC1: Ability to Check Employee is Present or Absent

export function checkEmployeeAttendance(): string {
    const IS_PRESENT: number = 1;

    let empCheck: number = Math.floor(Math.random() * 2);

    if (empCheck === IS_PRESENT) {
        return "Employee is Present";
    } else {
        return "Employee is Absent";
    }
}
