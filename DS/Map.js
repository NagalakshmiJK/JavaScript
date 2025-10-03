//Map is Same as object  type of map is an object
let map = new Map();
map.set(1,"macho") .set(2,"live script") .set(3,"javascript")  .set('based',"Ecma script") .set("undefined","value")

// console.log(map)
console.log(map.get(3))
console.log(map.has('based'))
console.log(map.get("undefined"))

for(keys of map)
    console.log(keys)
// console.log(map.set(2,"code io"))

map.delete("undefined")
console.log("After Delete ")
console.log(map)

map.clear()
console.log("After clear function ")
console.log(map)

