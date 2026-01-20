let person = {
    name: "abdulahi",
    age: 45,
    city: "london",

};
console.log(person.name); // abdulahi

// add property
person.job = "developer";

//loop through keys
for (let key in person) {
    console.log('${key: ${person[key]}');
}