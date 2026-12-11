function numberOccurences(givenArray, targetNumber){
//get the length of the array
let arrayLength=givenArray.length;
let count=0;
for(let i=0;i<arrayLength;i++){
    if(targetNumber===givenArray[i]){
        //if the number in iteration matches the targetnumber, increase he count by 1
        count++;
    }
}
console.log(count);
}
let givenArray=[2,13,5,6,13,13,13,1,2];
numberOccurences(givenArray,13);
numberOccurences(givenArray,2);
numberOccurences(givenArray,0);



