let sum=54; //it is global scope

function calcSum(a,b){
    let sum=a+b; //function scope
    console.log(sum);
}

{
    let a=27;
}

{
    let a=56; //block scope 
}

//Lexical scope

function outerfunc(){
    let x=7;
    let y=6;

    function innerfunc(){
        console.log(x);
        console.log(y);
    }
    
    innerfunc();
}

