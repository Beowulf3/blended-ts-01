interface User {
    readonly id: string | number;
    name: string;
    age: number;
    active: boolean;
}
const user: User = { id: "1", name: "Charlie", age: 25, active: true };
console.log(user);
