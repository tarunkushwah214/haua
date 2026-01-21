//calculate the average of three numbers
function calcavg(a,b,c){
    let avg=(a+b+c)/3;
    console.log(avg);
}
calcavg(7,5,9);

//print the multiplication table of any number

function table(n){
    for(let i=n;i<=n*10;i=i+n){
        console.log(i);
    }
}

table(9);