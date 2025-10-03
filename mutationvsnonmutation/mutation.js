//push adding element end of the array
//unshift adding element start of the array
// pop remove end of the array
//shift remove start of the 
//splice function default not delete index metion the index delete
let system =['processor',"os"]
console.log(system[0]);

system.push("motherboard","nic","RAM")
console.log(system)

system.unshift("Rom","Hardware","software")
console.log(system)

system.pop()
console.log(system)

system.pop("nic")
console.log(system)

system.shift()
console.log(system)

system.splice(1,2)
console.log(system)

system.splice("banana",1)
console.log(system)

system.splice()//not be removed
console.log(system)

system.sort()
console.log(system)