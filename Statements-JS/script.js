/*

Statements: Which are used to control to the flow of execution
            based on the condition is true or false
            1. if statement
            2. if-else statement
            3. else-if statement
            4. swich statement

*/

// If Statement
if(100>30){
    console.log('the condition is ture.');  
}else{
    console.log('the condition is false.');
    
}


// Else-If Statement:
let userName = 'Anirudh';
let password = 'chitti';

let inputUserName = 'Anirudh';
let inputPassword = 'chitti';

if(inputUserName === userName && inputPassword === password ){
    console.log(`Login form succusfully completed` + userName);
    

}
else if(inputUserName !== userName){
    console.log('UserName is not valide...!');
    
}
else if(inputUserName !== userName){
    console.log('UserName is not valide...!');
    
}
else{
    console.log('LogIn fails');
    
}



