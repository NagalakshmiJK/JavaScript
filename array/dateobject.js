let date = new Date();
console.log(date)
console.log(date.getFullYear())
console.log(date.getMonth()+1)
console.log(date.getDate())
console.log(date.getHours())
console.log(date.getMinutes())
console.log(date.getSeconds())

//set the all details changed
console.log("After changed Details");
let change = new Date();
// console.log(change.setgetMonth(2))
console.log(change.setFullYear(2005))
console.log(change.toLocaleDateString())
console.log(change.toDateString())
console.log(change.toLocaleString())
console.log(change.toLocaleTimeString())