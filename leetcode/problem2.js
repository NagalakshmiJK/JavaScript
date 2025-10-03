// the number increment
let countno = function counter(n){
   return function(){
     console.log(n);
     return n++;
   }    
}
let ans  = countno(10);
ans()
ans()
ans()
