//Spread Opreator
const nums1 = [1, 2, 3]
const nums2 = [4, 5, 6]
const nums3 = [...nums1, ...nums2]
console.log(nums3) // [1,2,3,4,5,6]
const numsWithouSpread = [nums1, nums2]
console.log(numsWithouSpread) // [[1,2,3,4,5,6]]
//Spread Operator with Objects
const person ={
name: "John Doe",
age: 18
}
const student ={
...person,
grade: "Diploma"
}
console.log(student) // { name: John Doe, age:20, grade: 10th}
const studentWithoutSpread = {
person,
grade: "Diploma"
}
console.log(studentWithoutSpread) // {person: {name: "John Doe",age:20},grade :'10th'}
//Using Spread Operator in Function Arguments
function sum(a, b, c){
return a + b + c
}
const listOfNums = [15, 30, 45]
console.log(sum(...listOfNums)) //90
//Destructuring + Spread Operator Together
//Array
const phones = ["iPhone", "Samsung", "Oppo", "Vivo", "Nokia"]
const [first,...rest] = phones
console.log(first) //iPhone
console.log(rest) // ["Samsung", "Oppo", "Vivo", "Nokia"]
//Objects
const phone = {
brand: "Apple",
name: "iPhone 18 Pro Max",
year:2026
}
const updatedphone ={
...phone,
name: "iPhone Due"
}
console.log(updatedphone)
//Combining Destructuring and Spread in Function Arguments
const printSoldierInfo = ({ name, ...rest }) => {
console.log(name)
console.log(rest)
}
const soldier = {
id: 101,
name: "Yoo Si Jin",
age: 32,
rank: "Captain"
}
printSoldierInfo(soldier)
