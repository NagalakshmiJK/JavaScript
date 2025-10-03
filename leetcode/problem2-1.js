// current first increment 1 by return the value
// reset the cuurent value by returned  
//current value decrement 1 by return the value 
// value = 5        o/p: 6 5 4
let leetcode = function(init){
    let no = init
    function increment(){
        console.log(++init)
    }function reset(){
        init = no
        console.log(no)
    }
    function decrement(){
        console.log(--init)
    }

    return{increment,reset,decrement}
} 
const values = leetcode(0)
values.increment()
values.increment()
values.decrement()
values.reset()
values.reset()


// const values = leetcode(5)
// values.increment()
// values.reset()
// values.decrement()

// const values = leetcode(-443)
// values.decrement()     //-444
// values.reset()         //-443
// values.reset()         //-443
// values.reset()         //-443
// values.decrement()     //-444
// values.increment()     
// values.reset()
// values.reset()
// values.increment()
// values.increment()
