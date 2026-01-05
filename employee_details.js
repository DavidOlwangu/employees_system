// employee_details.js
const employees = [
    {id: 1, name: 'Alice Smith', age: 30, department: 'HR', salary: 50000, specialization: 'Recruitment'},
    {id: 2, name: 'Bob Johnson', age: 25, department: 'IT', salary: 60000, specialization: 'Software Development'},
    {id: 3, name: 'Charlie Brown', age: 35, department: 'Finance', salary: 65000, specialization: 'Accounting'},
    {id: 4, name: 'David Wilson', age: 38, department: 'Registry', salary: 70000, specialization: 'Records Management'},
    {id: 5, name: 'Eva Davis', age: 28, department: 'HR', salary: 52000, specialization: 'Employee Relations'},
    // ... more employee records can be added here
];

function displayEmployees() {
    const totalEmployees = employees
        .map(employee => `<p> ${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary} </p>`)
        .join('');
    document.getElementById('employeesDetails').innerHTML = totalEmployees;
};

function calculateTotalSalaries() {
      const totalSalaries = employees.reduce((acc, employee) => acc + employee.salary, 0);
      alert(`Total Salaries: $${totalSalaries}`);
};

function displayHREmployees() {
     const hrEmployees = employees.filter(employee => employee.department === 'HR');
     const hrEmployeesDisplay = hrEmployees.map((employee, index) => `<p>${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`).join('');
    document.getElementById('employeesDetails').innerHTML = hrEmployeesDisplay;
};

function findEmployeeById(employeeId) {
      const foundEmployee = employees.find(employee => employee.id === employeeId);
      if (foundEmployee) {
      document.getElementById('employeesDetails').innerHTML =`<p>${foundEmployee.id}: ${foundEmployee.name}: ${foundEmployee.name} - ${foundEmployee.department} - $${foundEmployee.salary}</p>`;
      }
      else{
        document.getElementById('employeesDetails').innerHTML = 'no employee has been found with this ID';
       }
};

function findEmployeeBySpecialization(specialization) {
      const specializedEmployees = employees.filter(employee => employee.specialization === specialization);
        if (specializedEmployees.length > 0) {
        const specializedEmployeesDisplay = specializedEmployees.map(employee => `<p>${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`).join('');
        document.getElementById('employeesDetails').innerHTML = specializedEmployeesDisplay;
      } else {
        document.getElementById('employeesDetails').innerHTML = 'no employee has been found with this specialization';
      }
};
