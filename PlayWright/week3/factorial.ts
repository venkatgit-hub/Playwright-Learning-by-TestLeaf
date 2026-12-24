


function factorial(n:number){
let result:number=1
    if (n<0){
        return "it's not a positive  number";
    }
    else{
       for (let i=1;i<=n;i++){
        result*=i;
       }
       return result;
    }
}
console.log(factorial(-330));