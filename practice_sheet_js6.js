//Q1
let arr=[3,4,2,5,7,8];
let num=4;
function getElements(arr,num){
    for(let i=0;i<arr.length;i++){
        if(arr[i]>num){
            console.log(arr[i]);
        }
    }
}

getElements(arr,num);

//Q2
let str="abcdabcdefggh";

function uniqueCharacter(str){
    let ans="";
    for(let i=0;i<str.length;i++){
        let currchar=str[i];
        if(ans.indexOf(currchar)==-1){
            ans+=currchar;
        }
    }
    console.log(ans);
}

uniqueCharacter(str);

//Q3
let country=["australia","germany","united state of america"];
function longestCountry(country){
    let ans=""
    for(let i=0;i<country.length;i++){
        if(country[i].length>ans.length){
            ans=country[i];
        }
    }
    console.log(ans);
}
longestCountry(country);

//Q4
let str2="tarun";
function vowel(str2){
    let count=0;
    for(let i=0;i<str2.length;i++){
      if("aeiou".includes(str2[i])){
        count++;
      }
    }
    return count;
}

//Q5
let start=100;
let end=200;

function generateRandom(start,end){
    let diff=end-start;
    console.log(Math.floor(Math.random()*diff)+start);
}
generateRandom(start,end);

