//reverseString using loops

function reverseString(string){

    let newString="";     
    //initilized an empty value for storing the reversed value to use this in for loop
    for(let i=string.length-1;i>=0;i--)//used length property to find indexes of the sting value
        {
newString+=string[i];// i is the index value of string for current loop and stores in newstring using operatars(assignment and increment)
    }
    console.log(newString)
}
//calling functions
reverseString("testleaf");
reverseString("metaphysics");