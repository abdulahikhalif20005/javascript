// Parent Class
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  speak() {
    console.log("Animal makes a sound");
  }

  getInfo() {
    return `${this.name} is ${this.age} years old.`;
  }
}

// Child Class: Dog
class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age);    // inherit name and age
    this.breed = breed;  // own property
  }

  speak() {
    console.log(`${this.name} barks`);
  }

  fetch() {
    console.log(`${this.name} is fetching the ball`);
  }
}

// ------------------
// Create Dog Instances
// ------------------
const dog1 = new Dog("Buddy", 3, "Golden Retriever");
const dog2 = new Dog("Max", 5, "Labrador");

// ------------------
// Using the Dogs
// ------------------
console.log(dog1.getInfo()); // Buddy is 3 years old.
dog1.speak();                 // Buddy barks
dog1.fetch();                 // Buddy is fetching the ball

console.log(dog2.getInfo()); // Max is 5 years old.
dog2.speak();                 // Max barks
dog2.fetch();                 // Max is fetching the ball

// ------------------
// Polymorphism
// ------------------
const dogs = [dog1, dog2];
dogs.forEach(dog => dog.speak());
