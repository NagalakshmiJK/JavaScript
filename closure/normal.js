function outer(){
    msg = "Outer Good morning"       //priority 2
    function inner(){ 
        msg = "inner good morning"   //priority 1
        console.log(msg)
    }
    inner();
    console.log(msg)
}
let msg = "Good morning"       //priority 3
outer();
console.log(msg)

//first working priority 1 
