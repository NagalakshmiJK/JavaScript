// the shallow copy is a spead copy using copyed original data copyed after nested object or array reference value
// so shallow copy  affect the original nested object 

// object - shallow copy 
let object = {
    name : "Nagalakshmi",
    website : "house decoration",
    Interest : {
       Developer : ["web","software"]
    }
}

let dummy = {...object}
dummy.website= "Portfolio"
dummy.Interest.Developer = "Software"

let dummy2 = {...object , Interest : {...object.Interest}}
dummy2.name = "Aara"
dummy2.Interest.Developer = "web & Software"

console.log(object)

console.log(dummy)

console.log(dummy2)

// Deep copy using Json method

let deepobject = {
    name  : "i am deep",
    age : "copy the object",
    nestedobj : {
        role : "not affect original obj",
        change : "copy obj"
    }
}

console.log(deepobject)

//json stringify  -> all key and values convert to string format
// let copydeep = JSON.stringify(deepobject)
// console.log(copydeep)

//json parse  -> toconvert the string from obj
let objdeep = JSON.parse(JSON.stringify(deepobject))
objdeep.nestedobj.change = "not affect"
console.log(objdeep)

