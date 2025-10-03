//Async - Await concept in javascript
//await must be inside the functioned declared the function must be an async
let promiseconcept = new Promise((resolve, reject) => {
    let payment = true
    if (payment) {
        resolve(" Payment is send successfully ");
    }
    else {
        // reject(" payment is not sent something went to wrong ........ ");
                // (or)  not call reject method
        throw new Error(" Doesn't send the payment");
    }
})

async function paytype(){
    // this synchronous  but change synchronous 
try {
    let paymentrequest = await promiseconcept
    console.log(paymentrequest)
    let newmessage = await promiseconcept
    console.log("Gpay " + newmessage)
}
catch (error) {
    console.log(error) 
    //  or 
    // console.log(error.message)
}
finally {
    console.log("user request matched response has been sended")
}

}

paytype()
console.log(" Hi i am synchronous");
