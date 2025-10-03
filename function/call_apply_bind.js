// this keyword using the prototype depends method using call,apply,bind object inside function defined

let operate = {
    Deposit : 30000,
    widthdraw : 700
}

let object1 = {
    ATM : "Canara Bank",
    gender : "female",
    Deposit : 1000,
    widthdraw: 500,
    amount : function(){
        console.log(this.Deposit);             //print : 1000  Variables(ATM,gender,deposit,widthdraw) consider to local variable 
    },
    operation : function(x,y){
        console.log(this.widthdraw +" interest "+(x+y)) ;         //print  :  undefined  Variables(ATM,gender,deposit,widthdraw) consider to global variable
        return x;
    }
}

object1.operation.call(operate ,20,30)
object1.amount.call(operate)

//apply
object1.operation.apply(operate)
object1.operation.apply(operate , [10,20])           //argument pass the array format

//bind
let funstore = object1.operation.bind(operate ,1200,(30+4))           //the bind method should return any value
console.log(funstore());