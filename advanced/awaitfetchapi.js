async function fetchconcept(){
    try{
       const fetchlink =await fetch("")
       if(!fetchlink.ok){
        throw new Error("Error : Data not found")
       }
       else{
        const data = await fetchlink.json()
        console.log(data)
       }
    }
    catch(error){
        console.log(error.message)
    }
}
fetchconcept()

   