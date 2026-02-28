//1.
const employees = [
    {
        Name: "Alice",
        Age: 25,
        Designation: "Software Engineer"
    },
    {
        Name: "Bob",
        Age: 40,
        Designation: "Project Manager"
    },
    {
        Name: "John",
        Age: 28,
        Designation: "UX Designer"
    },
    {
        Name: "David",
        Age: 35,
        Designation: "Team Lead"
    }
];

console.log("Employee Details List:");
employees.forEach((employee, index) => {
    console.log(`\nEmployee ${index + 1}:`);
    console.log(`Name: ${employee.Name}`);
    console.log(`Age: ${employee.Age}`);
    console.log(`Designation: ${employee.Designation}`);
});

//2.