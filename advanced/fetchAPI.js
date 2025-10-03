fetch("https://fakestoreapi.com/carts")
.then((response) => {
    if(!response.ok){
        console.log("Error : Data not found");
    }
    else{
        return response.json() 
        .then((data) =>{
            console.log(data)
        })  
    }
})
.catch((error) => {
   console.log(error.message)
})