import type { Role } from './types.js';

// THIS IS THE ONLY FILE YOU EDIT TO CHANGE WHO CAN DO WHAT.
//
// 'employee' -> any logged-in employee may do it
// 'customer' -> any logged-in customer may do it
// 'self'     -> a user may do it only on their OWN record (id in the URL = id in the token)

export type Resource = 'customers' | 'employees';
export type Action = 'create' | 'list' | 'read' | 'update' | 'delete';
type Allowed = Role | 'self';

export const rules: Record<Resource, Record<Action, Allowed[]>> = {
    customers: {
        create: ['employee'],
        list: ['employee'],
        read: ['employee', 'self'], // a customer can read only their own record
        update: ['employee', 'self'], // a customer can update only their own record
        delete: ['employee'],
    },
    employees: {
        create: ['employee'],
        list: ['employee'],
        read: ['employee'],
        update: ['employee'],
        delete: ['employee'],
    },
};

// Which role "owns" the records of each resource (used for the 'self' rule).
export const selfRole: Record<Resource, Role> = {
    customers: 'customer',
    employees: 'employee',
};
