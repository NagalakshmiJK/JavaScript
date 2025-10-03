let process = {
    os : "window",
    processor : "AMD",
    RAM : "4GB",
}
console.log(process)

//object create method using 
let newobj = Object.create( process )
// console.log(newobj)
//the process assigned for newobj prototype 
//access 
// console.log(newobj.RAM)

//this prototype viewed
// console.log(newobj.__proto__) 
console.log(Object.getPrototypeOf(newobj))

newobj.ipaddress = "dynamic"
console.log(newobj)

//object assign 
//used for two object merge 
let javascript = {
    mainconcept : ['opertor',"loop","condition","basics"],
    DOM : "Manipulating",
    prototype : "inherite other object"
}

let learnjs = Object.assign(javascript , {objects : "method", callstack : "inteperiter program"})   
//the merging call by reference and 
console.log(learnjs)
console.log(javascript)

//entris method used for object to array convert
let array =  Object.assign( process , {life : "sun"})
console.log(array)

let arrayformat = Object.entries(array)
console.log(arrayformat)
arrayformat.push([newe])
console.log(Object.fromEntries(arrayformat))

console.log(Object.keys(array))
console.log(Object.values(array))
// console.log(Object.defineProperty())
          