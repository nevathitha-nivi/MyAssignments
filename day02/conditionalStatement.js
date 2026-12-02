function conditionalStatement(){
    var inputnum=99;
    if(inputnum>0){
        console.log("Number is Positive")
        if (inputnum%2==0){
            console.log("Positive Even Number");
        }
        else{console.log("Positive Odd Number");

        }
    }
    else if(inputnum<0){
        console.log("Number is negative");
        if (inputnum%2==0){
            console.log("Negative Even Number");
        }
        else{console.log("Negative Odd Number");
            
        }
    }
    else if(inputnum===0){
        console.log("Number is Zero");
    }
else {
    console.log("Not a number");
}
}
conditionalStatement();