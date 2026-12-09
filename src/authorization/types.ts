// The two kinds of users in this project.
export type Role = 'customer' | 'employee';

// What requireLogin saves on the request after the token is checked.
export interface AuthUser {
    id: number;
    role: Role;
}

// Lets us write req.user in any route or middleware.
declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}
