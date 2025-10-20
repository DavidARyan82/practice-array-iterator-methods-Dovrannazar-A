// Task 1: Using forEach()
let cities = ["Austin", "Dallas", "Houston", "Seattle", "Denver"];
cities.forEach(city => console.log(city.toUpperCase())); // Output: AUSTIN, DALLAS, HOUSTON, SEATTLE, DENVER

// Task 2: Transforming with map()
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares); // Output: [1, 4, 9, 16, 25]

// Task 3: Filtering with filter()
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score > 80);
console.log(highScores); // Output: [85, 90, 100]

// Task 4: Finding with find() and findIndex()
let favoriteFood = ["Pizza", "Hamburger", "Taco", "Kofte", "Soup", "Pasta"];

// Find the first food with more than 4 letters
let longNameFood = favoriteFood.find(food => food.length > 4);
console.log("First food with more than 4 letters:", longNameFood);

// Find the index of that food
let foodIndex = favoriteFood.findIndex(food => food.length > 4);
console.log("Index of that food:", foodIndex);