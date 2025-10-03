//without using resolve and reject method
let promise = new Promise((success,failier)=>{
    let ticket = true

    if(ticket){
        success("ticket is successfully booking")
    }
    else{
        failier("ticket is not available ")
    }
})
promise.then( (ticket)=>{
    console.log(ticket)
    let bed = "single"
    if(bed === 'single'){
        console.log("single bed booked sucessfully")
    }
    else{
        console.log("double bed booked sucessfully")
    }
}).catch((ticket)=>{
     console.log(ticket)
})