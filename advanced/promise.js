// promise constructure using create new promise 
// this promise concept used the resolve and reject two methods
let promise = new Promise( (resolve , reject )=>{

    let datareceived = true;
    // datareceived = false
    if(datareceived){
        resolve("Yes Sucessfully Received for Data")
    }
    else{
        reject("Doesn't received for Data")
    }
})

// promise.then(console.log).catch( console.log )
promise.then( (message)=>{
    console.log(message)
    return "Next message "+message
} )
.then( (msg)=>{
     console.log(msg)
})
.catch( (error) =>{
    console.log(error)
})