//spread operator used for array and object 
//normal copy operator values chaged for both array this disadvantage  spread intro
// follwed by call by reference

// let arr=[1,"five",null,78.99,9000]
// let arr2 = arr
// arr2[6] = "program"
// arr2[0]="own"
// console.log(arr2,arr)


//seard opertor
let spread =["one",24,"ara","Developer"]
let spreadcopy = [...spread]
console.log(spreadcopy,spread)
spreadcopy[0]=1211
spreadcopy[4]="target"
console.log(spreadcopy,spread)

console.log("object")
let object = {
    name : "karthika",
    age : 20,
    experience : "Fresher",
    jop : "Web Developer"
}

let object2 = {
    name: "Janani",
    age : 25,
    experience : "2year",
    jop : "software engineer"
}

 
let empdetail  = {...object , ...object2 ,relation : "friends"}

console.log(object)
console.log(object2)
console.log(empdetail)
