function outer(){
    let a = "Hello welcome to all"
    function inner(){
        console.log(a);
    }
    return inner
}
let print = outer();
print()