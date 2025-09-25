/*
What is the meaning of Data Types?;
 . what kind of data the storing a variable.

     - It is to store the data  , What kind data can be stord in side the variable.


Types of Datatypes 
    -. there are two types of datatypes;
    1. Primitive Datatypes: - It can hold only one value
    2. Non-Primitive Datatypes: - It can Hold the multiple data or complex data entities.

    -Types of Primitive Datatypes;
    1. sting  - is a inmutable sequece of characters.
    2. number
    3. boolean
    4. undefined
    5. null
    6. symbol
    7. BigInt

*/
/*

// String: it is collection of characters . it can be created two ways:
// 1. string Literal way:
let course ="JavaScript" ;

console.log(course);
console.log(typeof course);
console.log(course.length);

// 2. String constructer ways:

 let mode = new String('online / offline');
 console.log(mode);
 console.log(typeof mode);
 console.log(mode.length);

 */

// these are the three keywords to declare a variable
//  var
// let
// const


/* 2.Number :  it can be created two ways   
// 1. Number Literal way
let fee = 40000;
console.log(fee)
console.log(typeof fee);

// 2. Number constructor way:
let discountFee = new Number(3000)
console.log(discountFee)
console.log(typeof discountFee)

*/

/*
3. Boolean :
*/
 /* 1. Boolean Literial Why

let isClassAvailable = false;
console.log(isClassAvailable);
console.log(typeof isClassAvailable);

// 2. Boolean Constructor way:
let isClassCompleted = new Boolean(true);
console.log(isClassCompleted);
console.log(typeof isClassCompleted);
*/

/* 4. Undefined 
 let isClassEmpty;
 console.log(isClassEmpty)
 */
/*5 . Null: 

let table = null;
console.log(table);
*/

/*
 2. Non-Primitive Datatypes:

    - Array
    -Object
        -Literal Way
        -Contructor Way
        - Object.create()
        -Constructor Function way
- Array Of an Object
    -Functions
    -sets
    -maps
i- Wahat is an array?
    -collection of Elements.
    - Now arry can be also created how many ways?
    two ways. 
     First - literal way 
     second - constructor way.
*/
/* Array: Literal Way

let course = ['HTML', 'CSS', 'JS', 'BTS','React'];
console.log(course);
console.log(typeof course) // object
console.log(course.length);

//2. Array constructor way:
let technology =new Array ('Front-end','Back-end');
console.log(technology);
console.log(typeof technology);
*/

/* 

// 2. Object: 
    - So Generally Object Can be Created Four Ways
   
  
// 1. Literal way;  

 let details = {
    name : 'akash',
    course : 'JFS',
    mode : 'online / offline'
 }
   console.log(details);
   */
   
// 2. Constructor way:

// let newObject = new Object();
// newObject.fee = 10000
// console.log(newObject); //{}

/*
// Array of an Object

let list = [
    {
        name : 'Akash',
        Course : 'JFS',
        mode:'online / offline'
    },
    {
        name : 'Akash',
        Course : 'JFS',
        mode:'online / offline'
    },
    {
        name : 'Akash',
        Course : 'JFS',
        mode:'online / offline'
    }
]
console.log(list);
*/

// String Methods:

let course = 'UI Development';
console.log(course.length);

// 1 . indexOf()
console.log(course.indexOf('e'));
// 2. lastIndexOf()
console.log(course.lastIndexOf('e'));
// 3. charAt(index based number)
console.log(course.charAt(0));
console.log(course.charAt(13));

// 4. charCodeAt(): ASCII table 

console.log(course.charCodeAt(0)); // U
console.log(course.charCodeAt(1)); // I
-+
// 5. toUpperCase()
console.log(course.toUpperCase());
// 6. toLowerCass()
console.log(course.toLowerCase());
// 7. Split()
console.log(course.split());
// 8. replaceAll('old word','new word')
console.log(course.replaceAll('UI','Front-End'));
// 10. includes():

console.log(course.includes('Development'));

// 11. substring,'from index','last number'):

console.log(course.substring(3,14));

















   
 








 





