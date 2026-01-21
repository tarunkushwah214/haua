//create a function that returns the sum of numbers 1 to n.
function getsum(n){
    let sum=0;
    for(let i=1;i<=n;i++){
        sum+=i;
    }
    return sum;
}

//create a function thst returns the concstenation of all strings in an array.
let str=["hello","hi","by","!"];
function concat(str){
    let result="";
    for(let i=0;i<str.length;i++){
        result+=str[i];
    }
    return result;
}