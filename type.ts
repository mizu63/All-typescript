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


//****************************************************************** */
                       //Module 22: Practice Problems//
//********************************************************************** */

// Problem 1
// Problem statement: Declare a variable of type unknown holding a string. Use it to assert it as a string and get its length. Repeat using angle-bracket syntax <string>.
// Input: let val: unknown = "Hello TypeScript";
// Output: 16 (length), printed twice — once via as string, once via <string>.

// let val: unknown = "Hello TypeScript";

// let value= val as string;
// console.log(value.length)

// console.log((<string>val).length)

//********************************************* */
//Problem 2
// Problem statement: Declare a string | number union variable. Cast it safely to number and add 10. Then write a double assertion (as unknown as) example and comment why it's risky.
// Input: let value: string | number = "100";
// Output: 110 (safe cast result); commented risky example, no runtime output required.

//  let value: string | number = "100";
//  let total:number=Number(value)+10;
//  console.log(total)
//**************************************************** */
//Problem 3
// Problem statement: Create a Product interface with title: string, price: number, inStock?: boolean. Create two product objects — one with inStock, one without. Write a function that logs a product's price.
// Input: { title: "Laptop", price: 55000 } and { title: "Mouse", price: 500, inStock: true }
// Output: 55000 and 500 printed by the function.

// interface Product{
//      title: string,
//       price: number,
//        inStock?: boolean;
// }

// function product(pro:Product):void{
//   console.log(pro.price)
// }
// product({ title: "Laptop", price: 55000 })
// product({ title: "Mouse", price: 500, inStock: true })

//8*************************************************************
// Problem 4
// Problem statement: Create a type alias PaymentMethod = "cash" | "card" | "mobile". Comment why interface can't express this. Create an Order interface using PaymentMethod.
// Input: let method: PaymentMethod = "card";
//Output: Order object like { id: 1, method: "card" }, type-checked successfully.
// type PaymentMethod = "cash" | "card" | "mobile";
// interface Oder{
//     id:number,
//     method:PaymentMethod;
// }
// let method: PaymentMethod = "card";

// const oder:Oder={
//     id:1,
//     method:method
// }
// console.log(oder)

//************************************************** */

// Problem 5
// Problem statement: Write a generic function getLastElement<T> that returns the last element of an array. Test with number[] and string[].
// Input: [10, 20, 30] and ["a", "b", "c"]
// Output: 30 and "c"

// function getLastElement<T>(a:T[]):T{
//   return a[a.length-1]
// }
// console.log(getLastElement([10, 20, 30]))
// console.log(getLastElement(["a", "b", "c"]))
//ppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp

//Problem 6
// Problem statement: Create a generic interface Container<T> with item: T. Create one Container<number> and one Container<string>.
// Input: { item: 100 }, { item: "Books" }
// Output: Container<number> = { item: 100 }, Container<string> = { item: "Books" }

//  interface container<T>{
//     item:T;
//  }

//  const outputstring:container<string>={
//     item:"Books"
//  }
//   const outputnumber:container<number>={
//     item:100
//  }

//  console.log(outputnumber)
//  console.log(outputstring)
//%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
//Problem 7
// Problem statement: Create HasId interface (id: number). Write findById<T extends HasId> that searches an array for a matching id. Write a call that violates the constraint and comment on the error.
// Input: [{ id: 1, name: "A" }, { id: 2, name: "B" }], search id: 2
// Output: { id: 2, name: "B" }; commented line shows constraint-violation error (e.g. passing an object without id).

// interface HasId{
//     id  :number
// }

// function findById<T extends HasId>(array:T[],id  :number){
   
//     return array.find(a=>a.id==id)
  
// }
//  console.log(findById([{ id: 1, name: "A" }, { id: 2, name: "B" },{ name: "B" }],2))
//((((((((((((((((((((((((((((((((((((((((((((()))))))))))))))))))))))))))))))))))))))))))))
//Problem 8
// Problem statement: Create a string enum OrderStatus: Placed, Shipped, Delivered, Cancelled. Write a function that prints a readable message for a given status.
// Input: OrderStatus.Shipped
// Output: "Current status: SHIPPED" (or equivalent readable message)

// enum OrderStatus {
//   Placed = "PLACED",
//   Shipped = "SHIPPED",
//   Delivered = "DELIVERED",
//   Cancelled = "CANCELLED"
// }

// function showStatus(status:OrderStatus){
//    console.log(status)
// }
// showStatus(OrderStatus.Shipped)
//888888888888888888888888888888888888888888888888888888888888888888888888
//Problem 9
// Problem statement: Create an appConfig object (theme, version), lock it with as const. Try mutating a property and comment on the resulting error. Derive a union type from an array using typeof + as const.
// Input: const appConfig = { theme: "dark", version: 2 } as const;
// Output: commented error on mutation attempt (Cannot assign to 'theme' because it is a read-only property); derived union type example (e.g. "red" | "green" | "blue").


// const appConfig = {
//   theme: "dark",
//   version: 2
// } as const;

// const colors = ["red", "green", "blue"] as const;

// type Color = typeof colors[number];
// // type Color="red" |"green"|"blue";

// const myColor: Color = "red";

// console.log(appConfig);
// console.log(myColor);

/////////////////////////////////////////////////////////////////////

// Problem 10
// Problem statement: Create Employee interface (name, id, salary, department). Write updateEmployee using Partial<Employee>. Build two new types with Pick<Employee, "name" | "id"> and Omit<Employee, "salary">.
// Input: updateEmployee({ name: "Rafi" })
// Output: logs { name: "Rafi" }; Pick type = { name, id }; Omit type = { name, id, department }


// interface Employee{
//     name:string,
//     id:number,
//     salary:number,
//     department:string
// }

// function updateEmployee(employee:Partial<Employee>){
//    console.log(employee)
// }

// updateEmployee({ name: "Rafi" })
// //********** */

// type EmployeeBasic=Pick<Employee, "name" | "id">  // jai 2 ta chai nijar issa moto nite pari interface thaka 


// const employee1: EmployeeBasic = {
//   name: "Rafi",
//   id: 101
// };

// type EmployeeWithoutSalary = Omit<Employee, "salary">;// ai khane bad dibo salary ta tai ai khane emit babohar kora hoiya sa ja kono jinis bad pari 
// const employee2: EmployeeWithoutSalary = {
//   name: "Rafi",
//   id: 101,
//   department: "IT"
// };

// console.log(employee1);
// console.log(employee2);


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                         //OOP -->OBJECT ORIENTED PROGAMMING
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//  const creatpropaty = (name:string, age:number, email:string)=>{
//       let obj={name,age,email}
//       return obj
//   }

//   let mizu=creatpropaty("mizu", 34, "email");
//   console.log(mizu)

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



                                     //TYPESCRIPT PROBLAM SOVLING 


//************************************************************************************************************* */

//Problem 1 — Gaming Age Rating Checker

// function getAgeRatingAccess(age: number):string {
 
//       if(age <7){
//         return "E (Everyone)"
//       }
//       else if(age >=7 && age <=12){
//         return "E10+ (Everyone 10+)"
//       }
//         else if(age >=13 && age <=16){
//         return "T (Teen)"
//       }
//       else{
//         return "M (Mature)"
//       }
 
// }
//  let a=getAgeRatingAccess(5);
// console.log(a)
 
// let b =getAgeRatingAccess(10);
// console.log(b)
 
// let c=getAgeRatingAccess(15);
// console.log(c)
// let d=getAgeRatingAccess(20);
// console.log(d)


//Problem 2 — Smart Home WiFi Signal Statusv

// function getSignalStatus(strength: number){
 
//  if( strength >=0 && strength <=20){
//         return "Weak"
//       }
//       else if(strength >=21 && strength <=50){
//         return "Fair"
//       }
//         else if(strength >=51 && strength <=80){
//         return "Good"
//       }
//       else{
//         return "Excellent"
//       }
 
// }
// let a=getSignalStatus(10);
// // "Weak"
//   console.log(a)
// let b=getSignalStatus(35);
// // "Fair"
//  console.log(b)
// let c=getSignalStatus(65);
// // "Good"
//  console.log(c)
// let d=getSignalStatus(95);
// // "Excellent"
// console.log(d)


//Problem 3 — Esports Player Profile Card

// type Player={
//     username:string
//     level:number
//     region:string
  
// }

// function formatPlayerCard(player: Player): string {
 
//     return `${player.username} is a Level ${player.level} player from ${player.region}.`
 
// }

//  let output=formatPlayerCard({
//     username: "ShadowByte",
//     level: 42,
//     region: "Asia"
// });
// console.log(output)
 
// // Expected output:
// // "ShadowByte is a Level 42 player from Asia."

//Problem 4 — Music App Listening Time Tracker
  
//  interface Track{
//    title: string;
//     minutes: number;

//  }
// function calculateTotalListeningTime(tracks: Track[]): number {
 
//     let totalminutes=tracks.reduce((sum,item)=>sum+item.minutes,0)
//    return totalminutes
// }
// const tracks = [
//     { title: "Blinding Lights", minutes: 3 },
//     { title: "Levitating", minutes: 4 },
//     { title: "Peaches", minutes: 3 }
// ];
 
// console.log(calculateTotalListeningTime(tracks))
// // 10
 
// // another example:
// const tracks2 = [
//     { title: "Flowers", minutes: 3 },
//     { title: "Anti-Hero", minutes: 4 }
// ];
 
// console.log(calculateTotalListeningTime(tracks2)
// )
// // 7


//Problem 5 — Esports Tournament Player Stats
 
// interface Player{
//   name:string
//   scores:number[]
//  }
 
// function getPlayerStats(player: Player): { name: string; average: number; rank: string } {
 
//          let total:number=player.scores.reduce((sum,item)=>sum+item,0)
//          let average:number=total /player.scores.length

//          let rank = average >= 80 ? "MVP" : "Rookie";

//          return{
//              name:player.name,
//              average:average,
//              rank:rank
//          }
// }


// let item=getPlayerStats({
//     name: "Nova",
//     scores: [90, 85, 95, 80]
// })
//  console.log(item)
// // Expected output:
// // { name: "Nova", average: 87.5, rank: "MVP" }
 
// // another example:
// let item1=getPlayerStats({
//     name: "Zex",
//     scores: [60, 55, 70, 50]
// });
//   console.log(item1)
// Expected output:
// { name: "Zex", average: 58.75, rank: "Rookie" }

//Problem 6 — Music App Feature Access

// type Tier = "free" | "pro" | "premium";

// function canAccessOfflineMode(tier: Tier): boolean {
//   if (tier === "pro" || tier === "premium") {
//     return true;
//   }

//   return false;
// }

// console.log(canAccessOfflineMode("free"));    // false
// console.log(canAccessOfflineMode("pro"));     // true
// console.log(canAccessOfflineMode("premium")); // true


//Problem 7 — Food Delivery Menu Filter
// interface MenuItem{
//   name:string
//   price:number
//   tag:string
// }
// function findMenuItemsByTag(menu: MenuItem[], tag: string): MenuItem[] {
 
//      let output=menu.filter((menu: MenuItem)=>menu.tag===tag)
//     return output
// }

// const menu = [
//     { name: "Veggie Bowl", price: 350, tag: "vegan" },
//     { name: "Tofu Wrap", price: 300, tag: "vegan" },
//     { name: "Chicken Wings", price: 450, tag: "spicy" },
//     { name: "Beef Burger", price: 500, tag: "spicy" }
// ];
 
// console.log(findMenuItemsByTag(menu, "vegan"))
// // returns the Veggie Bowl and Tofu Wrap objects
 
// console.log(findMenuItemsByTag(menu, "gluten-free"))
// // returns an empty array


//Problem 8 — Notification Center Renderer
// type LikeNotification={
//      type: "like",
//     fromUser: string

// }

// type SystemNotification={
  
//     type: "system",
//     message:string
//     actionUrl?:string


// }

// function renderNotification(notification: LikeNotification | SystemNotification): string {
 
//    if(notification.type ==="like"){
//     return`${notification.fromUser} liked your post`
//    }
//     if (notification.actionUrl) {
//     return `System: ${notification.message} (Tap to view)`;
//   }

//   return `System: ${notification.message}`;
// }


// console.log(renderNotification({ type: "like", fromUser: "Aisha" }))
// console.log(renderNotification({ type: "system", message: "Maintenance complete." }))
// console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon.", actionUrl: "/billing" }))
// type UploadAction={
//     type: "upload",
//     sizeMB: number
// }

// type DeleteAction={
//     type: "delete",
//     sizeMB: number
// }




// function updateStorageUsage(currentUsageMB: number, action: UploadAction | DeleteAction): number {
//   if(action.type==="upload"){
//     return currentUsageMB+action.sizeMB
//   }
//   let result =currentUsageMB-action.sizeMB
  
//   if(result < 0){
//     return 0
//   }
//   return result
 
// }

// console.log(updateStorageUsage(2000, { type: "upload", sizeMB: 500 }))
// // 2500
 
// console.log(updateStorageUsage(2000, { type: "delete", sizeMB: 800 }))
// // 1200
//  console.log(updateStorageUsage(300, { type: "delete", sizeMB: 1000 }))
// // usage floor at zero:


//Problem 10 — EV Scooter Rental Fee Calculator
// type VehicleType = "scooter" | "ebike" | "moped";

// function calculateRentalFee(
//   vehicle: VehicleType,
//   minutes: number
// ): number {
//   if (vehicle === "scooter") {
//     return 10 + minutes * 2;
//   }

//   if (vehicle === "ebike") {
//     return 15 + minutes * 3;
//   }

//   return 25 + minutes * 5;
// }

// console.log(calculateRentalFee("scooter", 20));
// // 50

// console.log(calculateRentalFee("ebike", 20));
// // 75

// console.log(calculateRentalFee("moped", 20));
// // 125


//assientment 04

//Problem 1 — Battery Level Status



function getBatteryStatus(percentage:number):string {
    if(percentage >=0 && percentage<=20){
        return "Low"
    }
    else if(percentage >=21 && percentage<=50){
        return "Medium"
    }
    else if(percentage >=51 && percentage<=90){
        return "High"
    }
     return "Full"
}



// console.log(getBatteryStatus(10))
// console.log(getBatteryStatus(35))
// console.log(getBatteryStatus(75))
// console.log(getBatteryStatus(100))


//Problem 2 — Table Booking Confirmation



interface Booking{
    name:string
    guests:number
    time:string
}
function formatBookingConfirmation(booking:Booking): string {
     return`${booking.name}'s table for ${booking.guests} guests is confirmed at ${booking.time}.`
}




// console.log(formatBookingConfirmation({ name: "Aisha", guests: 4, time: "7:00 PM" }))
// console.log(formatBookingConfirmation({ name: "Rahim", guests: 2, time: "8:30 PM" }))


//Problem 3 — Weekly Expense Tracker

function calculateWeeklyTotal(expenses:number[]):number{
    return expenses.reduce((sum, item) => sum + item, 0)
}



// console.log(calculateWeeklyTotal([200, 450, 100]))
// console.log(calculateWeeklyTotal([1000, 250]))
// console.log(calculateWeeklyTotal([]))


//Problem 4 — Traffic Light Action


type Light = "red" | "yellow" |"green";
function getTrafficAction(light:Light):string {
    if(light === "red"){

        return "Stop"
    }
    else if(light === "yellow" ){

        return "Slow Down"
    }
    else{

        return "Go"
    }
}


// console.log(getTrafficAction("red"))
// console.log(getTrafficAction("yellow"))
// console.log(getTrafficAction("green"))

//Problem 5 — Quiz Score Summary

// function getQuizSummary(scores:number[]):{total:number; average:number}{

//     const total = scores.reduce((sum, item)=> sum + item, 0);
//     const average =scores.length=== 0 ? 0: total / scores.length;
//     return{
//         total,
//         average
//     }
// }




// console.log(getQuizSummary([8, 9, 7, 10]));
// console.log(getQuizSummary([5, 5]));
// console.log(getQuizSummary([]));




//.......PRICTIES........//



// function getEvenNumbers(array:number[]):[number[],number[]]{
//         let newarray=[]
//         let ubdate=[]

//         for(let i=0;i<array.length;i++){
//            if(array[i] %2==0){
//              newarray.push(array[i])
//            }
//            else{
//             ubdate.push(array[i])
//            }
//         }
//      return[ newarray, ubdate]
// }
// console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]))


// function findMaximum(array:number[]):number{

//        if (array.length === 0) {
//         return 0;
//     }
//     let maxnumber=0
//    for(let i=0;i<array.length;i++){
//     if(array[i]>maxnumber){
//         maxnumber=array[i]
//     }
//    }
//    return maxnumber

//     }




// console.log(findMaximum([10, 25, 7, 40, 15]))
// console.log(findMaximum([]))

// function countPositive(array:number[]):number{
//       let count=0
//       for(let i=0;i<array.length;i++){
//         if(array[i] > 0){
//           count ++
//         }
// }
// return count
// }




// console.log(countPositive([-2, 5, 7, -1, 0, 10]))



