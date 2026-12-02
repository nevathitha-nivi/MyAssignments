function palindromeNumbers(num){
    if(num<0){
        console.log("Given number is not a palindrome");
        return;
    }
    var originalNum=num;
    var reverse=0;
    while(num>0){
        var lastDigit=num%10;
        reverse=reverse*10+lastDigit;
        num=(num-lastDigit)/10;
    }
    if(originalNum===reverse){
    console.log("Given number is Palindrome");
    }
    else{
    console.log("Given number is not a Palindrome");
    }
}
palindromeNumbers(125821);
palindromeNumbers(50);
palindromeNumbers(785587);
palindromeNumbers(919);
palindromeNumbers(-99);
palindromeNumbers(98765);