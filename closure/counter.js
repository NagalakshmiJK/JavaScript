//state maintains
function creatercount()
{
    let count =0
    function counting(){
        count++;
        console.log("count value "+count)
    }
    
    function getcount(){
        return count
    }
    return {counting, getcount}
}
const value = creatercount()

value.counting()
value.counting()
console.log(value.getcount())