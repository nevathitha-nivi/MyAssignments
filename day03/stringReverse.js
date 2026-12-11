function stringReverse(name){
    var originalString=name;
    //console.log("Original Name:", originalString);
    var stringLength=originalString.length;
    for(let i=stringLength-1;i>=0;i--)
    {
        console.log(originalString.charAt(i));
    }
}
stringReverse("Nevathitha")
