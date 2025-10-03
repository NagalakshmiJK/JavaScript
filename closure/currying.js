//un currying
// function add(a,b,c){
//     console.log(a+b+c);
// }
// add(10,90,20)

//currying
function add(a){
    return function(b){
        return function(c){
            console.log(a+b+c)
        }
    }
}
add(24)(56)(0)
console.log(add(24))