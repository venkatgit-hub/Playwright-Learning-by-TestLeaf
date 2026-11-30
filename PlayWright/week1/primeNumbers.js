

//print prime numbers from 1 to 100


      // used 1 loops outer loop to provide values from 2 to 100 inner value find factors 
    
for (let num=1; num<=100;num++){
if (num!=1){
    let count=0;// initialized count variable to store the factors 
for (let i=1; i<=num;i++){ //compares 1 and the number itself and stops the loop
    if(num%i===0){  // using condition the count of factor will be stored
        count++
    }    
}
if (count === 2) {// if factors are 2 then only enters the condition 
    console.log(num);
}
} 
}
