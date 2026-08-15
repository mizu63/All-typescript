"use strict";
//1.modiul class888888888888888888888888888888888888888888888888888888888888888//
const fullname = "mizu";
console.log(fullname);
const aga = 60;
console.log(aga);
const array = ["mizu", "jim", "mishu"];
array.push("7");
console.log(array);
const array1 = [2, 4, 6, 7, 8];
array1.push(99);
console.log(array1);
const student = {
    name: "mizu",
    roll: 4,
    department: "computer",
    isactive: true
};
student.roll = 55;
console.log(student);
function add(a, b) {
    const total = a + b;
    return total;
}
const intotal = add(2, 8);
console.log(intotal);
const student1 = {
    name: "mizu",
    roll: 4,
    department: "computer",
    isactive: true
};
const { name: fullmane, roll } = student1;
console.log(fullmane);
