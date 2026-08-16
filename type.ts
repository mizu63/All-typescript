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
  
// const array:string[]=["Amina", "Rahim", "Karim", "Salma", "Rafi"];
// console.log(`Total student: ${array.length}`)

//4.Problem Statement:
// একটি tuple বানাও যেখানে একজন মানুষের নাম আর বয়স থাকবে।
// Input:
// ["Amina", 22]
// Output:
// Amina is 22 years old.

// const array:[string,number]=["Amina", 22];
// console.log(`${array[0]} is ${array[1]} years old.`)
// //or
// const array1:[string,number]=["Amina", 22];
// const[myname,age]=array1
// console.log(`${myname} is ${age} years old.`)

//5.Problem Statement:
// একটি user object বানাও যেখানে name required, কিন্তু email optional।
// Input:
// { name: "Amina" }
// Output:
// Name: Amina, Email: Not provided

// const user: { name: string; email?: string } = {name: "Amina"};

// console.log(`Name: ${user.name}, Email: ${user.email ?? "Not provided"}`);

//6.Problem Statement:
// একটি function লেখো যা একটি number নিয়ে check করবে সেটা even কি না।
// Input:
// isEven(8)
// Output:
// true

//  function isEven(num:number):boolean{
//     if(num % 2==0){
//         return true
//     }
//     return false
//  }
// console.log(isEven(8));

//7.Problem Statement:
// একটি function বানাও যা যেকোনো সংখ্যক number নিয়ে তাদের sum করবে।
// Input:
// sumAll(1, 2, 3, 4)
// Output:
// 10

// function sumAll(...nums:number[]):number{
//      let total=0;
//      for(let i=0;i<nums.length;i++){
//         total=total+nums[i]
//      }
//        return total;
// }
// console.log(sumAll(1, 2, 3, 4))

//8.Problem Statement:
// দুইটি array merge করো spread operator ব্যবহার করে।
// Input:
// [1, 2, 3]
// [4, 5, 6]
// Output:
// [1, 2, 3, 4, 5, 6]

// let array1:number[]=[1, 2, 3]
// let array2:number[]=[4, 5, 6]

// console.log([...array1,...array2])

//9.Problem Statement:
// একটি number positive না negative তা ternary operator দিয়ে বের করো।
// Input:
// num = 5
// Output:
// Positive

// const num:number = 5;
// console.log(num>0?"Positive":"negative")

//10.Problem Statement:
// একটি variable undefined হলে default value print করো।
// Input:
// username = undefined
// Output:
// Guest

// let username: string | undefined = undefined;

// console.log(username ?? "Guest");

//11.Problem Statement:
// একটি unknown type variable declare করো এবং পরে type check করে string হলে print করো।
// Input:
// "Hello"
// Output:

// let value: unknown = "Hello";

// if (typeof value === "string") {
//   console.log(value);
// }

//12.Problem Statement:
// একটি TypeScript program বানাও যেখানে একজন user-এর নাম, বয়স, email, skills, আর active status থাকবে। এরপর সব তথ্য print করবে।
// Input:
// {
//   name: "Amina",
//   age: 22,
//   email: "amina@email.com",
//   skills: ["HTML", "CSS", "TypeScript"],
//   active: true
// }
// Output:
// Name: Amina
// Age: 22
// Email: amina@email.com
// Skills: HTML, CSS, TypeScript
// Active: true


// const student:{name:string,age:number,email:string,skills:string[],active:boolean} ={
//   name: "Amina",
//   age: 22,
//   email: "amina@email.com",
//   skills: ["HTML", "CSS", "TypeScript"],
//   active: true
// }

// console.log(`Name: ${student.name}`);
// console.log(`Age: ${student.age}`);
// console.log(`Email: ${student.email}`);
// console.log(`Skills: ${student.skills.join(", ")}`);
// console.log(`Active: ${student.active}`);

//************************************ */
//Extra Challenge Ideas
//******************************************* */