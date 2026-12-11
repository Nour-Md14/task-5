// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function reverseString(text) {
    var reversed ="";
    for (var i=text.length-1; i >= 0; i--) {
        reversed += text[i];
    }
    return reversed;
}
console.log("Test 1:", reverseString("javascript"));
console.log("Test 1:", reverseString("dammahm-ruon"));


// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function isPalindrome(text) {
    var left=0;
    var right=text.length-1;
    while (left < right) {
        if (text.charAt(left) !== text.charAt(right)) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}
console.log("Test 2:",isPalindrome("madam"),isPalindrome("hello"));
console.log("Test 2:",isPalindrome("bowwe"),isPalindrome("bow12 - 21wob"));


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function findMaximum(numbers) {
    if (numbers.length === 0) {
        return null;
    }
    var maximum=numbers[0];
    for (var i=1; i < numbers.length;i++) {
        if (numbers[i]>maximum) {
            maximum=numbers[i];
        }
    }
    return maximum;
}
console.log("Test 3:",findMaximum([1,5,3,9,2]));
console.log("Test 3:",findMaximum([-10, -3,-7,-9,-17]));


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function factorial(number) {
    if (number < 0 || number % 1 !== 0) {
        return null;
    }
    var result=1;
    for (var i=2; i <= number; i++) {
        result *= i;
    }
    return result;
}
console.log("Test 4:",factorial(5));
console.log("Test 4:",factorial(16793));
console.log("Test 4:",factorial(-9));
console.log("Test 4:",factorial(2.7));


// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
function isPrime(number) {
    if (number < 2 || number % 1 !== 0) {
        return false;
    }
    for (var divisor=2; divisor*divisor <= number;divisor++) {
        if (number % divisor === 0) {
            return false;
        }
    }
    return true;
}
console.log("Test 5:",isPrime(7), isPrime(10));
console.log("Test 5:",isPrime(2.5), isPrime(1));


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
function removeDuplicates(values) {
    var uniqueValues = [];
//the outer loop passes over each element of the original array
    for (var i = 0; i < values.length; i++) {
        var alreadyExists = false;
//internal Loop checks whether the current item previously exists or not
        for (var j = 0; j < uniqueValues.length; j++) {
            if (values[i] === uniqueValues[j]) {
                alreadyExists= true;
            }
        }
        if (!alreadyExists) {
            uniqueValues[uniqueValues.length]=values[i];
        }
    }
    return uniqueValues;
}
console.log("Test 6:",removeDuplicates([1,2,2,3,4,4,5]));
console.log("Test 6:",removeDuplicates([1,1,1,1,1]));
console.log("Test 6:",removeDuplicates([]));
console.log("Test 6:",removeDuplicates([4,3,8,0,6]));
console.log("Test 6:",removeDuplicates(['a','a',8,'be','b',0,6]));


// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
function findMissingNumber(numbers) {
    var expectedTotal = 0;
    var actualTotal = 0;
//loop passes over numbers from 1 to 100
    for (var i = 1; i <= 100; i++) {
        expectedTotal += i;
    }
//loop passes over the elements of the array we have
    for (var j=0; j <numbers.length; j++) {
        actualTotal+=numbers[j];
    }
    return expectedTotal - actualTotal;
}
var missingSeq = [];
for (var seqNum = 1; seqNum <= 100; seqNum++) {
    if (seqNum !== 55) {
        missingSeq[missingSeq.length] = seqNum;
    }
}
console.log("Test 7:",findMissingNumber(missingSeq));


// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
function capitalizeWords(sen) {
    var result = "";
    for (var i = 0; i < sen.length; i++) {
//if the letter preceding the current letter is a space
//having a space before the current letter means that the current letter is the beginning of a new word (._.)
        if (i === 0 || sen.charAt(i - 1) === " ") {
            result += sen.charAt(i).toUpperCase();
        } else {
            result += sen.charAt(i);
        }
    }
    return result;
}

console.log("Test 8:", capitalizeWords("hello world from javascript"));
console.log("Test 8:", capitalizeWords("hi there i have an extreamly hard exam by the way"));
console.log("Test 8:", capitalizeWords("good  morn ing"));
console.log("Test 8:", capitalizeWords("i do 34not know w43hat to say"));

// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function areAnagrams(first, second) {
    if (first.length !== second.length) {
        return false;
    }
    var charCounts = {};
    for (var i = 0; i < first.length; i++) {
        var firstChar = first.charAt(i);
        if (charCounts[firstChar] === undefined) {
            charCounts[firstChar] = 1;
        } else {
            charCounts[firstChar]++;
        }
    }
    for (var j = 0; j < second.length; j++) {
        var secCharacter = second.charAt(j);
        if (charCounts[secCharacter] === undefined) {
            return false;
        }
        charCounts[secCharacter]--;
//if the number becomes negative it means that the second word used this letter more times than the first word*_*
        if (charCounts[secCharacter] < 0) {
            return false;
        }
    }
    return true;
}

console.log("Test 9:",areAnagrams("listen","silent"),areAnagrams("hello", "world"),areAnagrams("Aniara","ariana"));
console.log("Test 9:",areAnagrams("aniara","ariana"),areAnagrams("hello","ollhi"),areAnagrams("relett", "letter"));


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function chunkArray(values, size) {
    var chunks = [];
    if (size <= 0) {
        return chunks;
    }
//(i+=size)because every time we want to move to the beginning of the next group
    for (var i=0; i < values.length; i+=size) {
        var chunk = [];
        for (var j=i; j < i+size && j<values.length; j++) {
            chunk[chunk.length] = values[j];
        }
        chunks[chunks.length] = chunk;
    }
    return chunks;
}

console.log("Test 10:", chunkArray([1, 2, 3, 4, 5, 6, 7], 3));
console.log("Test 10:", chunkArray(['a','a',1,7,'',4,3,'z','b','a',9,9,3,1,2], 4));

// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function findPairWithSum(numbers, target) {
    for (var i = 0; i < numbers.length; i++) {
        for (var j = i + 1; j < numbers.length; j++) {
            if (numbers[i] + numbers[j] === target) {
                return [numbers[i],numbers[j]];
            }
        }
    }
    return null;
}

console.log("Test 11:", findPairWithSum([10,5,2,7,8,3], 10));
console.log("Test 11:", findPairWithSum([45,17,89,92,100,36,33,25,78], 170));
console.log("Test 11:", findPairWithSum([1,3,2,7,9,4], 17));


// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function rotateLeft(val,positions) {
    var rotated = [];
    if (val.length === 0) {
        return rotated;
    }
    var shift = positions % val.length;
    if (shift < 0) {
        shift += val.length;
    }
    for (var i = 0; i < val.length; i++) {
        rotated[i]=val[(i+shift) % val.length];
    }
    return rotated;
}

console.log("Test 12:",rotateLeft([1, 2, 3, 4, 5], 2));
console.log("Test 12:",rotateLeft([47, 29, 51, 63, 91, 40], 3));


// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
function findIntersection(first, second) {
    var intersection=[];
    for (var i = 0; i < first.length; i++) {
        var inSecond = false;
        var alreadyAdded = false;
        for (var j = 0; j < second.length; j++) {
            if (first[i] === second[j]) {
                inSecond = true;
            }
        }
//ensure the item is not duplicated-_*
        for (var k = 0; k < intersection.length; k++) {
            if (first[i] === intersection[k]) {
                alreadyAdded= true;
            }
        }
        if (inSecond && !alreadyAdded) {
            intersection[intersection.length] =first[i];
        }
    }
    return intersection;
}
console.log("Test 13:", findIntersection([1, 2, 3, 4], [3, 4, 5, 6]));
console.log("Test 13:", findIntersection([5,10,15,20,25],[10,20,30,40,50]));

// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
function countCharFreq(text) {
    var freq = {};
    for (var i = 0; i < text.length; i++) {
        var char =text.charAt(i);
        if (freq[char] === undefined) {
            freq[char]= 1;
        } else {
            freq[char]++;
        }
    }
    return freq;
}

console.log("Test 14:", countCharFreq("hello"));
console.log("Test 14:", countCharFreq("let it happen-tame impala"));


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
function flatNestedArr(values) {
    var flattened =[];
    function addValues(items) {
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (item !== null && typeof item === "object" && typeof item.length === "number") {
                addValues(item);
            } else {
                flattened[flattened.length]= item;
            }
        }
    }
    addValues(values);
    return flattened;
}

console.log("Test 15:", flatNestedArr([1, [2, 3], [4, [5, 6]]]));
console.log("Test 15:", flatNestedArr([25, [39, [60, 44]], 1]));

// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function findLongest(sen) {
    var longestWord="";
    var currentWord="";
    for (var i = 0; i <= sen.length; i++) {
        if (i === sen.length || sen.charAt(i) === " ") {
            if (currentWord.length > longestWord.length) {
                longestWord=currentWord;
            }
            currentWord ="";
        } else {
            currentWord += sen.charAt(i);
        }
    }
    return longestWord;
}

console.log("Test 16:", findLongest("The quick brown fox jumped over the lazy dog"));
console.log("Test 16:", findLongest("But I want to live and not just survive"));
console.log("Test 16:", findLongest("Someday you're gonna be all alone. So you need to figure out how to take care of yoursel"));
console.log("Test 16:", findLongest("i have three exams this week, wish me luck for God's sake"));


// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
function findMostFreq(values) {
    if (values.length === 0) {
        return null;
    }
    var mostFrequent=values[0];
    var highestCount=0;
    for (var i = 0; i < values.length; i++) {
        var count = 0;
        for (var j = 0; j < values.length; j++) {
            if (values[i] === values[j]) {
                count++;
            }
        }
        if (count > highestCount) {
            highestCount=count;
            mostFrequent=values[i];
        }
    }
    return mostFrequent;
}

console.log("Test 17:", findMostFreq([1, 2, 3, 2, 2, 4, 5, 2]));
console.log("Test 17:", findMostFreq(["a", "b", "c", "a", "b", "a"]));
console.log("Test 17:", findMostFreq(["cat", "dog", "cat", "bird", "dog", "cat", "dog"]));


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.
//
// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)
function sortByAge(people) {
    var sortedPeople = [];
    for (var i = 0; i < people.length; i++) {
        sortedPeople[i] = people[i];
    }
    for (var pass = 0; pass < sortedPeople.length; pass++) {
        for (var j = 0; j < sortedPeople.length - 1 - pass; j++) {
            if (sortedPeople[j].age > sortedPeople[j+1].age) {
//swap
                var tempPerson= sortedPeople[j];
                sortedPeople[j] = sortedPeople[j+1];
                sortedPeople[j+1] = tempPerson;
            }
        }
    }

    return sortedPeople;
}

console.log("Test 18:", sortByAge([
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
]));
console.log("Test 18:", sortByAge([
    { name: "Sara", age: 22 },
    { name: "Lina", age: 19 },
    { name: "Maya", age: 25 },
    { name: "Nour", age: 20 }
]));

// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function FirstNonRepeatChar(text) {
    for (var i = 0; i < text.length; i++) {
        var repeats = false;
        for (var j = 0; j < text.length; j++) {
            if (i !== j && text.charAt(i) === text.charAt(j)) {
                repeats=true;
            }
        }
        if (!repeats) {
            return text.charAt(i);
        }
    }
    return null;
}
console.log("Test 19:", FirstNonRepeatChar("swiss"));
console.log("Test 19:", FirstNonRepeatChar("aabbcd"));


// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.
//
// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function containsValue(values, target) {
    for (var i = 0; i < values.length; i++) {
        if (values[i] === target) {
            return true;
        }
    }
    return false;
}
function symDiff(first, second) {
    var difference=[];
    for (var i = 0; i < first.length; i++) {
        if (!containsValue(second,first[i]) && !containsValue(difference, first[i])) {
            difference[difference.length]=first[i];
        }
    }
    for (var j = 0; j < second.length; j++) {
        if (!containsValue(first,second[j]) && !containsValue(difference, second[j])) {
            difference[difference.length]=second[j];
        }
    }
    return difference;
}
console.log("Test 20:",symDiff([1,2,3],[3,4,5]));
console.log("Test 20:",symDiff([39,47,30],[20,39,40,30]));