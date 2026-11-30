// Example 1: Length of the last word
function lengthOfLastWord(s) {
    let words = s.split(" ");              // using Split turned into array  words
    let lastWord = words[words.length - 1]; //  Find the last word in array
    console.log(lastWord.length);                 
}

lengthOfLastWord("Hello World");   

// Example 2: Length of the last word (with extra spaces)
function lengthOfLastWordTrim(s) {
                       
    let words = s.trim().split(" ");            //  trims the string and Split into words
    let lastWord = words[words.length - 1];    //  Identify the last word
    let length = lastWord.length;              //  Calculate its length
    console.log(length);                            
}
lengthOfLastWordTrim("   fly me   to   the moon  ");  

// Example 3: Check if two strings are anagrams
function isAnagram(str1, str2) {
  
    // 1st using split converts into array and Sort the characters alphabeticaly 
    //and using join()converts to string
    let a = str1.split("").sort().join("");
    let b = str2.split("").sort().join("");
    console.log(a===b);//Compare and prints
}

isAnagram("listen", "silent");   // true
isAnagram("hello", "world");     // false