
function fibonacci(n:number){
// 0, 1 at their fibonacci will be 0 and 1 only 
let a:number=0;
let b:number=1;

if (n===0){
    return n;
}
else if (n===1)
{
    return n;
}
else{
//starts loop from 2nd position 
for (let i=2;i<=n;i++){
   let c=a+b;
   a=b;
   b=c;
}
 return b
}
}
console.log (fibonacci(2)); 