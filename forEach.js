//FOR EACH
const arr = [1,2,3,4,5,67];
arr.forEach((element, index) => {
    console.log(index, element);
});


const veg = ["Cocumber", "Potato", "Tomato", "Garlic"]
veg.forEach((element,index) => {
   console.log(index + " I like " + element)
})


const digits = [1,2,3,4,5]
digits.forEach((element) =>{
    console.log(element*2)
})


const numbers = [3, 7, 10, 12, 15, 20];
numbers.forEach((element) => {
    if(element % 2 === 0 ){
        console.log(element)
    }
})


const number = [12, 5, 8, 21, 30, 7, 14, 9];
number.forEach((element) => {
    if (element % 2 === 0){
        console.log(element*2)
    }
})

// let z;
// for(z=10; z>=0; z--){
//     console.log(z)
// }
