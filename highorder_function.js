function multiplegreet(func,n){
    for(let i=1;i<=n;i++){
        func();
    }
}

let greet=function(){
    console.log("hello");
}
multiplegreet(greet,10);

//returns a function

function oddorevenFactory(request){
   if(request=="odd"){
     return function(n){
        console.log(!(n%2==0));
    }
   }

   else if(request=="even"){
    return function(n){
        console.log(n%2==0);
    }
   }
   else{
    console.log("wrong request");
   }
}