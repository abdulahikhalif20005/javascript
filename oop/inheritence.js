// Parent Class
class Animal {
  constructor(name, age) {
    this.name = name;   // data
    this.age = age;     // data
  }

  // common method
  speak() {
    console.log("Animal makes a sound");
  }

  // shared behavior
  getInfo() {
    return `${this.name} is ${this.age} years old.`;
  }
}

// Child Class: Dog
class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age);        // inherit data from Animal
    this.breed = breed;     // own data
  }

  // polymorphism (method override)
  speak() {
    console.log(`${this.name} barks`);
  }

  fetch() {
    console.log(`${this.name} is fetching the ball`);
  }
}

// Child Class: Cat
class Cat extends Animal {
  constructor(name, age, color) {
    super(name, age);        // inherit data from Animal
    this.color = color;     // own data
  }

  // polymorphism (method override)
  speak() {
    console.log(`${this.name} meows`);
  }

  scratch() {
    console.log(`${this.name} is scratching`);
  }
}

// ------------------
// Using the classes
// ------------------

const dog = new Dog("Buddy", 3, "Golden Retriever");
const cat = new Cat("Whiskers", 2, "Gray");

console.log(dog.getInfo());   // Buddy is 3 years old.
dog.speak();                  // Buddy barks
dog.fetch();                  // Buddy is fetching the ball

console.log(cat.getInfo());   // Whiskers is 2 years old.
cat.speak();                  // Whiskers meows
cat.scratch();                // Whiskers is scratching

// ------------------
// Polymorphism
// ------------------
const animals = [dog, cat];

animals.forEach(animal => {
  animal.speak();
});
