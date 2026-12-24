//
enum Environment{
    'LOCAL' ,'DEVELOPMENT', 'STAGING' ,
'PRODUCTION'
}


function runTests(env:Environment){

   console.log(`Running tests against ${Environment[env]} environment`);
}

runTests(0);//prints the value at 0 index 
runTests(Environment.DEVELOPMENT);
runTests(2);//prints the value at 2 index 
runTests(Environment.PRODUCTION);