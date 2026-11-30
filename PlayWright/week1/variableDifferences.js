//  var vs let vs const 

//used var as block variable 

const browserVersion="Chrome"

function getBrowserVersion(){
    if(browserVersion=="Chrome"){
       var browserVersion="Edge"
    }
    console.log(browserVersion)
}
getBrowserVersion()// here we have declared variable using var,
// due to var is function scoped var declaration will be hoisted until function level and no value will be assigned so result will be undefined

//used let as block variable 

const browser="Firefox"

function getBrowserType(){
    if(browser=="Firefox"){
       let browser="Safari"
    }
    console.log(browser)
}
getBrowserType()// here we declared variable using let, it is block scope, we are calling to print outside the block,
// so it will consider global variable