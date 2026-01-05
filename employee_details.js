// employee_details.js
const employees = [
    {id: 1, name: 'Alice Smith', age: 30, department: 'HR', salary: 50000},
    {id: 2, name: 'Bob Johnson', age: 25, department: 'IT', salary: 60000},
    {id: 3, name: 'Charlie Brown', age: 35, department: 'Finance', salary: 65000},
    {id: 4, name: 'David Wilson', age: 38, department: 'Registry', salary: 70000},
    // ... more employee records can be added here
];

function displayEmployees() {
    const totalEmployees = employees
        .map(employee => '<p> ${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary} </p>')
        .join('');
    document.getElementById('employeeDetails').innerHTML = totalEmployees;
}