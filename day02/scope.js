function learnscope(){
    var sub1=10;
    var sub1=1;   //Redeclare and reassign allowed
    let sub2=20;
    //let sub2=2;   Redeclare not allowed
    sub2=2;       //Reassign allowed
    const sub3=30;
    //let sub3=9;   Redeclare and reassign not allowed
    //sub3=9;
    console.log("printing marks:",sub1,sub2,sub3);
    console.log("Total:",sub1+sub2+sub3);
    if(true){
        var sub1=100;
        let sub2=200;
        const sub3=300;
        let sub4=400;
        let sub5=500;
        console.log("printing marks:",sub1,sub2,sub3,sub4,sub5);
            console.log("Total:",sub1+sub2+sub3+sub4+sub5);
    }
        //console.log("printing marks:",sub1,sub2,sub3,sub4,sub5); //Reference Error for sub4 and sub5
            console.log("printing marks:",sub1,sub2,sub3);
            console.log("Total:",sub1+sub2+sub3);
            console.log("Average is:", average);  //hoisting
            var average=sub1+sub2+sub3;
            console.log("Student Name:", Name);   //hoisting
            let Name = "John";
}
learnscope();
