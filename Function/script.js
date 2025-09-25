/*

- How to create a function.  
- How to call the function .

Syntex of creating a function declaration/ defination 
function <Function_name>{
 
code can be executed.

}

*/

// Types of functions :
// 1 . Function without parameters:
/*
function greet(){
    // console.log('hello');
    let a = 10;
    let b = 20;
    let sum = a+b;
    console.log(sum);
    
    
}
// Calling the function :
greet()
*/     

// 2. Function with parameters :
/*

Syntax:

    function <f.n>(para1,para2,para3...paraN){
    
        // Own Logics 
    }

    <f.n>(argm1,argm2,argm3...argmN)
 
// function add(){-
//     let c;
//     let d;
//     let res = c+d;
//     console.log(res);
    
// }
// add()

// function add(c,d){
//     let res = c+d;
//     console.log(res);
    
// }
// add(10,30)


function login(userName,password){

    if((userName ==='Sanjay') && (password === '12345')){
        console.log('Sanjay is the Student of AIT');
        
    }else{
        console.log('Sanjay is not the Student of AIT');
        
    }

}
login('Sanjay','12345')
login('sanjay','12345')

*/

// 3. Function with default parameter:        
/*
function product(amount,discount=10){
    let finalPrice = amount-(amount*discount/100);
    console.log(finalPrice);
    
}
product(40000,15)
*/

// 4. Function with return statement / keyword. 

// function addition(a,b){

//         let sum = a+b;
//         return sum;                 
// }
// console.log(addition(10,20))

// one more example 

// function greet(c,d){
//     let res = c+d;
//     console.log(res);
//     let msg = 'Hello';
//     return msg;
// }
// console.log(greet(1,2));

// 2nd more example ;
// // function greet(){
// //     let a = 10;
// //     let b = 20;
// //     let msg = a+b
// //     return 'Hello';
  
    
// }
// console.log(greet());

// // 5. Nest Fanction :
// function parent(){
//     let year = 2025;
//     function child(){
//         console.log(year);
//     }
//     child()
// }
// parent()

// Function declaration :///////////////////
// function add(){
//     console.log('Function declaration');
    
// }
// add()

// Function Expression:///////////////////////

/* Syntax of Expression :


function(){

}
add{
}
*/

// let additi  = function(){
//     console.log('Function expression..!');
    
// }
// additi();

// let additi = function(a,b){
//     return a+b;
// }
// console.log(additi(2,5));
// console.log(additi(5,5));



// Arrow Function :///// - important 
/*
// let add = () =>{
//     console.log('Arrow Function..!');
    
// } 
// add()

// let addition = (a,b) =>{
//         return a+b;
// }
// console.log(addition(2,5))


//- (arrow shorter way)
 
let addition = (a,b) => a+b;

console.log(addition(2,5));
*/
// let msg = () => {
// return 'Function expression with variable function';
// return 'Function expression with variable function';
// }
// console.log(msg());



// Inside an object how to create a method 

/*
let product ={
    brandName : 'Samsung',
    brandPrice : '12000',
    color : 'Gray',
    moreInfo : function(){
        console.log(`This is brandName ${product.brandName} It's a brsndPrice ${product.brandPrice} and color ${product.color}`);
        
    }

}
product.moreInfo()
*/

/*

1. Fist Class Functions :
2. Higher-Order-Function:
3. Callback Functions :


*/

// Example for First class Function :   

// let a = 10;
// let func = function(){};

// console.log(a);
// console.log(func);

// Example For Higher Order Function :
/*
// function add(a,b){
//     // console.log('We are Learning H_O_F');
//     let sum = (a+b);
//     console.log(sum);
    
// }
// add(10, function(){})

// function add(){
//     return function(){}
// }
// console.log(add());

// function addition(a,b){
//     return function(){};
// }
// console.log(addition(10,function(){}));
*/

// Callback Function: //////////////////////////////////////////

let a = 10;
console.log(a);
/////////////////////////////////////////////
function add(){
    let msg = 'Hello';
    console.log(msg);
    
}
add();
///////////////////////////////////////////
let btn = document.querySelector('button');
btn.addEventListener('click',function(){
    console.log('Button was clicked...!');
    

})









































































































