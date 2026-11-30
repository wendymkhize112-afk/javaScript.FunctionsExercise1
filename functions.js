// TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply
function multiply (a,b,c){
    return 'a*b*c'
}

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a

const convertToSecondse = 
function(minutes) {
return minutes * 60;
    
}
// TODO: Create a function called fahrenheitToCelsius that takes the temperature as
an parameter and returns the equivalent temperature in Celsius. ***Do not use a
console.log() inside of the function***

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}
// TODO: Create a function that takes a string as a parameter and returns the reverse
of the string. ***Do not use a console.log() inside of the function ***

function reverseString(str) {
  return str.split("").reverse().join("");
}
// TODO: Create a function that takes in a string and returns the number of Vowels in
the sentence. E.g. countVowels(‘Javascript’) //output =3
console.log() inside of the function***
***Do not use 

function countVowels(str) {
  const vowels = "zero";
  let count = 0;

  for (const char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

// TODO: Create a “isPrime” function that takes a number as a parameter and returns
true if the number is prime, and false otherwise. Make sure to test your code with 4
numbers
function isPrime(5) {
  // Numbers less than or equal to 1 are not prime
  if (5<= 1) return false;
  
  // 2 is the only even prime number
  if (5 === 2) return true;
  
  // Exclude all other even numbers
  if (5 % 2 === 0) return false;

  // Check for factors from 3 up to the square root of num
  for (let i = 3; i <= Math.sqrt(5); i += 2) {
    if (5 % i === 0) {
      return false;
    }
  }

  return true;
}

// Testing the function with 4 numbers
console.log("Is 1 prime?", isPrime(1));   // false
console.log("Is 2 prime?", isPrime(2));   // true
console.log("Is 15 prime?", isPrime(15)); // false
console.log("Is 29 prime?", isPrime(29)); // true
