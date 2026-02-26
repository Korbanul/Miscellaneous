//Task 1
function Multiply(a,b,c,d){
    return a*b*c*d
}

//Task 2

function EvenOddOp(a)
{
    if(a%2==0)
    {
        return a/2
    }else{
        return a*2
    }
}

//Task 3
function make_avg(arr,n){
    let sum=0;
    for(let i =0;i<n;i++)
    {
        sum+=arr[i]
    }
    return sum/n
}

//Task 4

function count_zero(str){
    let count=0;
    for(i of str){
        if(i==="0")
        {
            count++
        }
    }
    return count
}

//Task 5

function odd_even(a){
   return a%2==0 ? "Even" : "Odd"
}

console.log("Task 1 Multiply 4 Number: ",Multiply(2,3,4,5))
console.log("Task 2 even odd Operation: ",EvenOddOp(11))
let arr=[1,2,3,4,5]
console.log("Task 3 make_avg: ",make_avg(arr,5))
console.log("Task 4 Count Zero Number of 0 is: ",count_zero("00110010101"))
console.log("Task 5 even_odd:",odd_even(13))