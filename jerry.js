// // // Q1
// //  let num = parseInt(prompt("enetr number here: "))
// // if (num % 2 == 0) 
// //   {
// //   console.log("it is an even number")
// // }
// // else
// // {
// //   console.log("it is an odd number")
// // }

// // Q2
// // let num = 13
// // if (num > 0) 
// //   {
// //   console.log("it is  ")
// // }

// // let num =7
// // for (let i = 1; i <= 15; i++) {
// //   console.log((num) + "x" + (i) + "=" + num * i)
// // }

// // let num = 2
// // for (let i = 0; i <= 12; i++) {  
// //  console.log((num) + "+" + (i)    + "=" + " " +(num + i))
// // }

// // let num = 3
// // for (let i = 1; i <= 12; i++) {
//   // console.log((num) + "/" + (i) + "=" + " " + (num / i ))
// // }




// let information = {
//   firstName: "sallam",
//   lastName: "jerry",
//   courses: ["sew102", "sew191", "gns102"]
// }

// for(Key in information){
// console.log(information[Key])
// }

// document.getElementById("BTN").addEventListener;
// ("submit", function(e) {
//  e.PreventDefault();
// })

// let count = 0;
// setInterval(() => {
//   if (count <= 200) {
//   Document.getElementById("Counter").innerText = count++
//   }
// }, 10);
// console.log(count)
let info = require("./jerry.json")

for (let i = 0; i < info.length; i++) {
  console.log(info[i].courses)
  
}
