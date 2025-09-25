/*

Array:
    - Array is a pack of dsta.
    - Array is a non-primitive datatype.
    - Array is mutable.
    - The main motto of using which can store one or miltiple 
     values under a single variable .
    -Array is a continuous memory allpocation of the same data
     or different data types.
    - Array can be started always from 0. 
    
///////////////////////////////

Array creation :

    - Array Literal way : best approach.
    - Array constructore way: not rec

/////////////////////////////
Array syntax:

    Key board arrayName = ['ele1','elem2',.....'elemN']

/////////////////////////
Array Can have Properties and Methods :


*/

// 1. Array constructor way
let courseDetails = new Array(1,2,3,4,5)
console.log(courseDetails);
console.log(typeof courseDetails); // Object -new key bord

// 2. Array Literal Way :

let personDetails = ['Kishore',27,9593579235,'kishore@gmail.com','CBU',
    'CBU','UI-React','ReactDevlopper','Singlr']
console.log(personDetails.length);
console.log(typeof personDetails); // object

//////// To access a Specific element from an array:
// Approach - 1:
let resultOne = personDetails[3];
// let resultOne = personDetails['kishore@gmail.com']
console.log(resultOne);
// Approach - 2:
console.log(personDetails[3]);
console.log(personDetails[4]);
console.log(personDetails[6]);

//////////// Loops: For Loops: Extracting all the elements from an array:
for(let i=0; i<personDetails.length;i++){
    console.log(personDetails[i]);
    
}

////////////////// Array Methods: ////////////

// Mutable :

let movieTicket = ['Free','Booked','Free','Free','Booked']

console.log(movieTicket[2]);
console.log(movieTicket[3]);
    console.log(movieTicket);
    

// movieTicket[2] = 'Booked';
// movieTicket[3] = 'Booked'
// console.log(movieTicket);


// let passengers = ['Koti','Anirudh','Samjay','Raj']
// console.log(passengers);

// 1. Array.push()
// passengers.push('Kishore');
// console.log(passengers);

// 2. Array.pop():
// passengers.pop('Kishore')
// console.log(passengers);

// 3. Array.unshift()
// passengers.unshift('VIP person')
// console.log('VIP seat :',passengers);

// 4. Array.Shift():
// passengers.shift()
// console.log(passengers);

// 5. Array.Splice: - 3 Paramiters (from the index, delete elements, add new elements):

// passengers.splice(1,0,'Pavan');
// console.log('Pavan has placed in the place of Anirudh : ', passengers);

// 6. Array.indexOf()
// console.log('Sanjya seat number is :', passengers.indexOf('Samjay'));

// 7. Array.includes():

// console.log('Is Raj available:',passengers.includes('Raj'));

// 8.Array.Concat: It creates a brand new array :
// let busNumber = ['KA10BT9876']
// let cabNumber = ['AP03AZ9676']
// let res = busNumber.concat(cabNumber);
// console.log(res);

/* 9. Array.slice(from index . last number based) vs Splice vs Split() 

    Splice:
    Split: String to array
    slice: It extracts a part of an array : it also create a brand new array .

*/
// let windowSeater = passengers.slice(2,4)
// console.log('Window seat people are: ', windowSeater);

// 10. reverse():
// console.log(passengers.reverse());

// 11. Jion();


// console.log(passengers.join());








    




