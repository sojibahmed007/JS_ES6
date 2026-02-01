// //arrow function
// const add = (a, b) => a + b;
// console.log(add(5, 10));
// //spread operator
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const arr3 = [...arr1, ...arr2];
// console.log(arr3);
// //array max
// const arr4 = [1, 2, 3, 4, 5];
// const max = Math.max(...arr4);
// console.log(max);
// //copy array
// const arr5 = [...arr4];
// console.log(arr5);
// //object spread operator
// const obj1 = { name: "John", age: 30 };
// const obj2 = { ...obj1, city: "New York" };
// console.log(obj2);
// //object destructuring
// const { name, age } = obj2;
// console.log(name, age);
// //Keys, values, entries, delete, seal, freeze
// const obj3 = { name: "John", age: 30 };
// console.log(Object.keys(obj3));
// console.log(Object.values(obj3));
// console.log(Object.entries(obj3));
// delete obj3.age;
// console.log(obj3);
// Object.seal(obj3);
// obj3.age = 40;
// console.log(obj3);
// Object.freeze(obj3);
// obj3.age = 50;
// console.log(obj3);  
//loop in object
const obj4 = { name: "John", age: 30 };
for (const key in obj4) {
    console.log(key, obj4[key]);
}