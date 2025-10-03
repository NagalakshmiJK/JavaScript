let matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9],
    [10]
]

// one type normaly used for every one
console.log("normal type")
for(i=0;i<matrix.length;i++)      //matrix length = 4
{
   for(j=0;j<matrix.length;j++)   //matrix length = 4
    console.log(matrix[i][j])
}

//best inner loop row length based
console.log("Another type Different way")
for(i=0;i<matrix.length;i++)                //matrix length = 4
{
   for(j=0;j<matrix[i].length;j++)          //matrix length 1-loop=3 , 2-loop = 3 , 3-loop=3,4th loop = 1
    console.log(matrix[i][j])
}