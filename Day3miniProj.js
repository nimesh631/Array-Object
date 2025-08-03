// Helper function: Count vowels
function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }
  return count;
}

// Helper function: Reverse string
function reverseString(str) {
  let rev = "";
  for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
  }
  return rev;
}

// Helper function: Capitalize first letter
function capitalizeFirst(str) {
  if (str.length === 0) return "";
  return str[0].toUpperCase() + str.slice(1);
}

// Helper function: Check palindrome (ignoring case & non-alphabetic chars)
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

// Main function: Analyze input text
function analyzeText() {
  const userInput = prompt("Enter some text:");
  if (userInput === null || userInput.trim() === "") {
    console.log("No input provided.");
    return;
  }

  console.log("Characters:", userInput.length);
  const words = userInput.trim().split(/\s+/);
  console.log("Words:", words.length);
  console.log("Vowels:", countVowels(userInput));
  console.log("Reversed:", reverseString(userInput));
  console.log("Capitalized:", capitalizeFirst(userInput));
  console.log("Is Palindrome?", isPalindrome(userInput) ? "Yes" : "No");
}

// Run the analyzer
analyzeText();
