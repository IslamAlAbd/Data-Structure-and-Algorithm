class Stack {
  constructor() {
    this.items = [];
  }

  push(item) {
    this.items.push(item);
  }
  pop() {
    return this.items.pop();
  }
  peek() {
    return this.items[this.items.length - 1];
  }
  isEmpty() {
    return this.items.length === 0;
  }
  isValid(string) {
    const pairs = {
      ")": "(",
      "}": "{",
      "]": "[",
    };

    for (const char of string) {
      if (char === "(" || char === "{" || char === "[") {
        console.log("this is first if", char);
        this.push(char);
      } else if (pairs[char]) {
        console.log("this is else if", char);
        if (this.peek() === pairs[char]) this.pop();
        else return false;
      }
    }
    return this.isEmpty();
  }
  isStringPalindrome(string) {
    const cleanedString = string.toLowerCase();
    for (let i = 0; i < Math.floor(cleanedString.length / 2); i++) {
      this.push(cleanedString[i]);
    }
    for (
      let i = Math.ceil(cleanedString.length / 2);
      i < cleanedString.length;
      i++
    ) {
      if (cleanedString[i] === this.peek()) this.pop();
      else return false;
    }
    return this.isEmpty();
  }
}

let stack = new Stack();
console.log(stack.isStringPalindrome("a")); // true

// const isPalindrome = (string) => {
//   const s = string.toLowerCase();
//   let left = 0;
//   let right = s.length - 1;

//   while (left < right) {
//     if (s[left] !== s[right]) return false;
//     left++;
//     right--;
//   }
//   return true;
// }
