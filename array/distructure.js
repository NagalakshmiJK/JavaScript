//minmum length array concept working 
let sum = [9, 8, 7,[ 6, [5]], 4, 3]

// console.log(sum[0])
// console.log(sum)
console.log(sum.flat(Infinity))
let [a,,,b,c,,m]= sum;
let [...l]=sum;
let [o,k,,n] =sum;
console.log(a,b,c,m);
console.log(l);
console.log(o,k,n)
