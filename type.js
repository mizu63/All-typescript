"use strict";
//1.modiul class888888888888888888888888888888888888888888888888888888888888888//
// const fullname:string="mizu";
// console.log(fullname)
// const aga:number=60;
// console.log(aga)
// const array:string[]=["mizu","jim","mishu"]
// array.push("7")
// console.log(array)
// const array1:number[]=[2,4,6,7,8]
// array1.push(99)
// console.log(array1)
// const student:{name:string,roll:number,department:string,isactive:boolean,age?:number}={
//     name:"mizu",
//     roll:4,
//     department:"computer",
//     isactive:true
// }
// student.roll=55
// console.log(student)
// function add(a:number,b:number):number{
//     const total=a+b;
//     return total
// }
// const intotal:number=add(2,8)
// console.log(intotal)
// const student1:{name:string,roll:number,department:string,isactive:boolean,age?:number}={
//     name:"mizu",
//     roll:4,
//     department:"computer",
//     isactive:true
// }
// const{name:fullmane,roll}=student1
// console.log(fullmane)
/*********************************************Module 21 — Problem Set*************************************************************/
//1.Problem Statement:
// একটি function বানাও যা একটি user-এর নাম আর বয়স নিয়ে sentence print করবে।
// Input:
// printUser("Amina", 22)
// Output:
// Amina is 22 years old.
// function printUser(name:string,age:number):void{
//   console.log(`${name} is ${age} years old.`)
// }
// printUser("Amina",22)
//////////////////////////////////////////////////////////////////////////////////
//2.Problem Statement:
// একটি product-এর নাম, price, এবং availability store করো primitive types use করে।
// Input:
// name = "Laptop"
// price = 45000
// isAvailable = true
// Output:
// Laptop cost 45000 and is available: true
// const product: string = "Laptop";
// const price:number = 45000;
// const isAvailable:boolean = true;
// console.log(`${product} cost ${price} and is available: ${isAvailable}`)
//3.Problem Statement:
// একটি array বানাও যেখানে student-এর নাম থাকবে এবং কতজন আছে সেটা কনসোল করবে।
// Input:
// ["Amina", "Rahim", "Karim", "Salma", "Rafi"]
// Output:
// Total student: 5
const array = ["Amina", "Rahim", "Karim", "Salma", "Rafi"];
console.log(`Total student: ${array.length}`);
