//length of last word
let testOne="Hello World";
//Split the word
let result1=testOne.split(" ");
//get the length
let result1Length=result1.length;
//identifying the length of last word
console.log(`Last word is ${result1[result1Length-1]} and length is ${result1[result1Length-1].length}`);

//length of last word with extra spaces
let testTwo=" fly me to the moon ";
//Remove the extra spaces
let testTwoDefined=testTwo.trim();
//split the word
let result2=testTwoDefined.split(" ");
//get the length
let result2Length=result2.length;
//identifying the length of last word
console.log(`Last word is ${result2[result2Length-1]} and length is ${result2[result2Length-1].length}`);

//Anagram
function isAnagram(word1, word2){
    //converting to lowercase
    //split the words to characters
    //sort the characters in alphabetical order
    //join the characters to a string
    let word1Split=word1.toLowercase().split("").sort().join("");
    let word2Split=word2.toLowercase().split("").sort().join(""); 
    //compae both the strings
    if(word1Split === word2Split){
        console.log(`Given word ${word1} and ${word2} are Anagrams`);
    }
    else{
        console.log(`Given word ${word1} and ${word2} are not Anagrams`);
    }
}
isAnagram('listen', 'silent');
isAnagram('hello', 'world');
