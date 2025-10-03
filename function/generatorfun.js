function* multireturn(){
    yield "c"
    yield "c++"
    yield "java"
    yield "python"
}
let content = multireturn()
console.log(content.next().value);
console.log(content.next())
console.log(content.next())
console.log(content.next())
console.log(content.next())