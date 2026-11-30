// finding given word is a palindrome or not, if the word is reversed also it should give same word



function isPalindrome(word){

    let newWord="";     
    //initilized an empty value for storing the reversed value to use this in for loop
    for(let i=word.length-1;i>=0;i--)//used length property to find indexes of the sting value
        {
 newWord+=word[i];// i is the index value of string for current loop and stores in newstring using operatars(assignment and increment)
    }

   if (word===newWord)// now value is comapared strictly if both are same then only if block will exicute 
    {
    return true;
   }
   else {
     return false
   }
}
//calling the function 
console.log(isPalindrome("madam"))
console.log(isPalindrome("level"))
console.log(isPalindrome("janam"))
