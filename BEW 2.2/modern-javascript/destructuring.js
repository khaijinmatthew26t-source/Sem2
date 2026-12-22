//Object Destructuring
const student = {
    name: "John Doe",
    age: 18,
    grade: "Diploma",
    parents: {
        father: "Mark Joe",
        mother: "Jane Doe"
    }
}
const name = student.name //The noob way
const { age, grade } = student //The pro way (destructuring)

//Nested Destructuring
const {parents: {father, mother } } = student
const {parents } = student

console.log(name)
console.log(age)
console.log(grade)
console.log(father)
console.log(mother)
console.log(parents)

// Destructing Arrays
const colors = [`red`, `green`, `blue`]
const [firstColor, secondColor, thirdColor] = colors
console.log(firstColor)
console.log(secondColor)
console.log(thirdColor)

// Destrcturing Function Parameters
function greatPerson({name,age}){
    console.log(`Hello, ${name}. You are ${age} years old.`)
}
const person = {
    name:"Jackie Chan",
    age:67
}
greatPerson(person)

// Write me the the above function, name it greatPersonWithoutDestructuring, do it the way without
// destructuring.The call of the function has to be same, only passing person as an entire object
// variable in.
const greatPersonWithoutDestructuring = (person) => {
    console.log(`Hello,${person.name}.You are ${person.age} years old.`)
}
greatPersonWithoutDestructuring(person)


// Default values with Destructuring
const car = {
    brand: "Toyota",
    model: "Camry",
    color: "blue" // You can commenting this line
}
//.                 Default valu of 'color' is black
const {brand, model, color = "black"} = car
console.log(color)

// You can do the same thing with arrays
const shoes = ["Air Jordan", "Yeezy"]
const [firstShoe, secondShoe, thirdShoe = "Speedcat"] = shoes
console.log(thirdShoe)