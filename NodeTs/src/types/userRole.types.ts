export const userRoles = {
    ADMIN: "admin",
    GUARD: "guard",
    OPERATOR: "operator",
    COORDINATOR: "coordinator"
} as const;

export type UserRole = typeof userRoles[keyof typeof userRoles];
