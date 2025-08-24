enum Role {
  Admin,
  User,
  Guest
}
function getPermissions(role:Role): string[] {
    switch (role) {
        case Role.Admin:
            return ["create", "read", "update", "delete"];
            break;
        case Role.User:
            return ["read", "update"];
            break;
        case Role.Guest:
            return ['read'];
            break;
        default:
            return [];
            break;
    }
}
console.log(getPermissions(Role.Admin));
