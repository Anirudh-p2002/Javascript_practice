/*

Type conversion / castingb : Explicitly 

        - Conversion can be done three datatypes :
        
                - String 
                - Niumber 
                - Boolean

       - Not for Undefined and null ...

Tpye Coercation : Implicitly - JS 


*/                   
 // Type Conversion :
 /* 
 
    - To Converting 'Numerig Staring' 'Into Number':
                - Number Method ()
                - Modern JS
                - Parseint()
                - ParseFloat()

    -  To Convert Number Itno String 

                - String Constructor
                - toString()
                
    - To Convert Boolean Type: 

        - Boolean Constructor: 
        - Fasly Value:
                -0
                -undefined
                -null
                -NaN
                -

        - Truthy:

 */
// - TO convert 'Numeric String' into 'number':

// let numOne = 2025;
// console.log(numOne);
// console.log(typeof numOne);

// console.log(`------- Numeric string------`);

// let numStr = '2025.209js';
// console.log(numStr);
// console.log(typeof numStr);
// console.log(`------ Number () ------`);
// let num = Number(numStr)
// console.log(num);

/* console.log(`------ Modern JS ()--------`);*/
// console.log(+456789);
// console.log(`------ ParseInt ()------`);
// console.log(parseInt(numStr));
// console.log(`-------- ParseFloat-------`);
// console.log(parseFloat(numStr));

// // To convert number into string:
// console.log(`----- String Canstructor------`);

// let str = 2025;
// console.log(str);
// console.log(typeof str);


// let newStr = new String(str)
// console.log(newStr);
// console.log(`-------- toString------`);
// console.log(str.toString());
// console.log(typeof str);

// // Boolean Conversion:

// console.log(Boolean(0)); //
// console.log(Boolean(undefined)); //
// console.log(Boolean(null)); //
// console.log(Boolean('')); // Empty String
// console.log(Boolean(' ')); //
// console.log(Boolean('js'));

/*Type coercion :*/

console.log(1+2); // 3
console.log(2+3); // 5

console.log(1+'20');
console.log(1+20+1+'100');
console.log('20'+2+'20');
console.log(2+'JS'+20);

console.log(2+null); // null is empty 
console.log(null+2+'20');
console.log(undefined+null);
console.log(undefined+null+'JS');
console.log(2+'JS'+undefined+null); // 


console.log(10-2);
console.log(10-'2');
console.log(10*'2');
console.log(10+'2');

































 
 

