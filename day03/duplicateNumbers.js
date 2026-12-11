function duplicateNumber(originalArray){
    var givenNumber = originalArray;
    console.log("Given Array of Numbers:", givenNumber);
    var sortedNumber = givenNumber.sort((a,b)=>(a-b));
    console.log("After Sorting:", sortedNumber);
    for(let i=0;i<sortedNumber.length-1;i++)
    {
        if(sortedNumber[i] === sortedNumber[i+1]){
        console.log(sortedNumber[i], "is a duplicate Number");
    }
    }
}
duplicateNumber([10,20,30,20,40,10,50]);
duplicateNumber([100,89,100,89]);