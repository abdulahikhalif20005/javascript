// // set.js
const people = new set(["abdulahi", "abdi", "john", "Ahmed"]);
console.log("initial set:", people);

// // Initial data
// const namesArray = ["abdulahi", "abdi", "john", "Ahmed"];

// // 1. Create a Set
// const namesSet = new Set(namesArray);
// console.log("Initial Set:", namesSet);

// // 2. Add elements
people.add("Fatima");
// namesSet.add("mohamed");
// namesSet.add("john"); // duplicate (ignored)
// console.log("After add:", namesSet);

// // 3. Check if value exists
// console.log("Has 'abdi'?", namesSet.has("abdi"));
// console.log("Has 'ali'?", namesSet.has("ali"));

// // 4. Get size
// console.log("Size:", namesSet.size);

// // 5. Delete element
people.delete("Ahmed");
// namesSet.delete("Ahmed");
// console.log("After delete:", namesSet);

// // 6. Iterate over Set (for...of)
// for (const name of namesSet) {
//   console.log("Iterate:", name);
// }

// // 7. forEach
// namesSet.forEach(name => {
//   console.log("forEach:", name);
// });

// // 8. Convert Set to Array
// const namesArrayFromSet = [...namesSet];
// console.log("Set to Array:", namesArrayFromSet);

// // 9. Clear Set
// const tempSet = new Set(namesSet);
// tempSet.clear();
// console.log("After clear:", tempSet);

// // --------- Advanced Set Operations (Custom Functions) ---------

// const setA = new Set(["abdulahi", "abdi", "john"]);
// const setB = new Set(["john", "Ahmed", "ali"]);

// // 10. Union
// const union = new Set([...setA, ...setB]);
// console.log("Union:", union);

// // 11. Intersection
// const intersection = new Set(
//   [...setA].filter(value => setB.has(value))
// );
// console.log("Intersection:", intersection);

// // 12. Difference (A - B)
// const difference = new Set(
//   [...setA].filter(value => !setB.has(value))
// );
// console.log("Difference (A - B):", difference);

// // 13. Subset check
// const isSubset = (subset, superset) =>
//   [...subset].every(value => superset.has(value));

// console.log("Is setA subset of union?", isSubset(setA, union));

// // 14. Remove duplicates from array using Set
// const duplicateArray = ["abdulahi", "abdi", "abdulahi", "john"];
// const uniqueArray = [...new Set(duplicateArray)];
// console.log("Unique Array:", uniqueArray);


console.log(people);