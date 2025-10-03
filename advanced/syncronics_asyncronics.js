// syncronics order to run use of some more time to wait aftetr to order run 
//  first what is excuted this related running 

function first(){
    console.log("first");
}
function second(){
    console.log("second");

}
function third(){
    console.log("third")
}

console.log("syncronics");
third();
first();
second();
third();

console.log("asyncronics")
setTimeout(first , 5001)
setTimeout( second , 3000)
third();
let array = {
    name : "win",
    age :1
}
setInterval(array , 1000 )
