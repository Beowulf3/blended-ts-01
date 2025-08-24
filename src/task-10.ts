const users = ["alice", "bob", "charlie"];
interface User {
    id: number;
    name: string;
}

function toUserObjects(names: string[]): User[] {
    const UsersArray = names.map((name) => {
        return {
            id: names.indexOf(name)+1,
            name,
        }
    });
    return UsersArray;
}
console.log(toUserObjects(users));
