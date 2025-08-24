interface Users {
    name: string;
    age: number;
}
const users: Users[] = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
];

users.push({ name: "John", age: 29 });
console.log(users);
