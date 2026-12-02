// TODO: Create a multiline string using template literals
const greeting  = `This is a greeting from me to you. Hello there. I hope you are enjoying the day so far.`
console.log(greeting)

// TODO: Create a function that uses template literals for HTML generation
function createUser(user){
  return `
  <div class="user">
      <h2>${user.name}</h2>
      <p>Email: ${user.email}</p>
      <p>Phone: ${user.phone}</p>
    </div>
  `
}

const user = {
  name: "John Doe",
  email: "johndoe0727@valve.com",
  phone: "069 420 6767"
}

const htmlOutput = createUser(user)
console.log(htmlOutput)

// TODO: Convert regular functions to arrow functions
/*

Before:
function add(a, b) {
  return a + b;
}

*/
const add = (a, b) => a + b
/*

Before:
function greet(name) {
  return `Hello, ${name}!`;
}

*/
const greet = name => `Hello, ${name}!`
/*

Before:
function getTimestamp() {
  return Date.now();
}

*/
const getTimestamp = () => Date.now()

console.log("add(5, 3):", add(5, 3))
console.log("greet('Maya'):", greet("Maya"))
console.log("getTimestamp():", getTimestamp())

// TODO: Use arrow functions with array methods
const users = [
  { id: 1, name: 'Jordan', score: 85, active: true },
  { id: 2, name: 'Taylor', score: 92, active: false },
  { id: 3, name: 'Morgan', score: 78, active: true },
  { id: 4, name: 'Casey', score: 95, active: true }
]

const activeUserNames = users.map(user => user.name)
const totalActiveScore = users.reduce((total, user) => total + user.score, 0)

console.log('Active User Names:', activeUserNames)
console.log('Total Active Score:', totalActiveScore)