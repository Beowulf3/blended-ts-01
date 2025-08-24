interface User {
    username: string;
    age: number;
    city?: string;
}
type Role = "admin" | "user" | "guest";

function createUserCard({username, age, city}: User, role: Role): string {
    if (city) {
        return `${username} (${age}) - ${role} from ${city}`;
    } else {
        return `${username} (${age}) - ${role} from Unknown`;
    }
}
console.log(createUserCard({ username: "Anna", age: 25, city: "Kyiv" }, "admin"));
console.log(createUserCard({ username: "Max", age: 30 }, "guest"));