let os=[]
console.log(os.length)
//values pushed the os array
os.push("window","AMD","intel")
console.log(os)
console.log(os.length)

os[1]="linux";
os[2]="mac os"
console.log(os)

os.push("DOS os")
console.log(os)
console.log(Object.keys(os))

os.pop("DOS os")
console.log("After poped ")
console.log(os)

//index identify used
console.log(Object.keys(os))

os[7]="window11"
console.log(os)
console.log(Object.keys(os))
console.log(os[5])                           //undefined

//for of loop  undefined print 0 to end
console.log("For of Answer")
for(const key of os.keys()){
    console.log(`${key} : ${os[key]}`)
}

console.log("For Each Answer")      //current available location only print 0,1,2,5
os.forEach((item,key) => {
    console.log(`${key} : ${item}`)    
});

os.reverse();
console.log("After Reverse Array")
console.log(os)