//finding thr type of the number

function numbertype(number){

    if(typeof number==='number'){ // here checked whetehr provided valuse is number only using strict equality,
    // // then only entrs into if block otherwise gose to else block
     if (number>0){
        console.log(" Given number is Positive ")
    }
    else if(number<0){
        console.log(" Given number is Negative ")
    }
    else  {
        console.log(" Given number is 0 ")
    }
    }
    else  {
        console.log(" please provide  numbers only ")
}
    }
   
numbertype(20);
numbertype(0);
numbertype(-10);
numbertype(true);
numbertype("-20");

