// call back is a one function to be passed argument of another function

function operator(op,a){            //op is a function stored variable //a is normal value stored variable
    return op(a)
}

let mul = (a) => a*5

console.log(operator(mul,3))