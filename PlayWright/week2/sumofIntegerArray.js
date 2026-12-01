let numArr = [2, 8, 3826, 2, 738, 36, 28, 46, 3]; // creates array of nine numbers
let sum = 0; // initializes total sum to zero

for (let i = 0; i <= numArr.length - 1; i++) { // loops from first to last
  sum += numArr[i]; // adds current element to sum
} 

console.log(sum); // Prints final sum, 