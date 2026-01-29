export class EmployeeAttendance {
    private static readonly IS_PRESENT: number = 1;

    public checkAttendance(): string {
        const empCheck: number = Math.floor(Math.random() * 2);
        if (empCheck === EmployeeAttendance.IS_PRESENT) {
            return "Employee is Present";
        } else {
            return "Employee is Absent";
        }
    }
}
