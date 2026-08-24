// OBJECT
let person={
    name : "Bushra",//string
    age : 19,//number
    isPass : false,//boolean
    city : "RYK",
    phone: "03013546899",
    education :{
        uni : "KFUEIT",
        subject : "IT",    
    }//nested
}

person.age=20;//update
person.education.subject="CS"
console.log(person);
console.log(typeof("phone"))//typeof


//conditional statements
const a = 5;
const b = 10;
if(a > b){
    console.log("a is greater than b")
}
else{
    console.log("b is greater than a")
};

//ternary
const x = 10;
const result = x > 5 ? "x is greater than 5" : "x is less than or equal to 5";
console.log(result);

//optional chaining
const student={
    name:"Alia",
    age : 20,
}
console.log(student?.city);

//switch
let months = 2;
switch(months){
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    default:
        console.log("Invalid month");
}

//for loop
for(z=0;z<=10;z++) {
    console.log(z)
}

//function
function add (a,b){
    return(a+b);
}
console.log(add(5,5));

const greet = (x) => x*x ;   //arrow
console.log(greet(2));

function isEven(num){
    return num%2 === 0;
}
console.log(isEven(4))

function maxNum(num1,num2){
    if(num1>num2){
        return num1
    }else{
        return num2
    }
}
console.log(maxNum(2,3))


//array
const fruits = ["apple", "mango", "Banana", "Orange"]
fruits.pop();
fruits.push("Watermelon")
fruits.shift();
fruits.unshift("guava")
console.log(fruits)
console.log(fruits.length)

// console.log(Array.prototype);

