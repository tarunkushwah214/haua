//creating function
function hello(){
    console.log("hello ji");
}

//calling function
hello();
hello();

function printname(){
    console.log("tarun");
    console.log("aman");
}
printname();

//we can use loops in function
function print1to5(){
    for(let i=1;i<=5;i++){
        console.log(i);
    }
}
print1to5();

//we can use if else in function
function isAdult(){
    let age=18;
    if(age>=18){
        console.log("adult");
    }
    else{
        console.log("not adult");
    }
}
isAdult();
