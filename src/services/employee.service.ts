import argon2 from "argon2";
import { db } from "../../config/database.js";
interface CreateEmployeeInput {
  name: string;
  role: string;
  password: string;
  email: string;
  phoneNumber: number;
  gender: string;
}

interface UpdateEmployeeInput {
  name?: string;
  role?: string;
  password?: string;
  email?: string;
  phoneNumber?: number;
  gender?: string;
}

interface Employee {
  id: number;
  name: string;
  role: string;
  email: string;
  phoneNumber: number;
  gender: string;
}

export const createEmployee = async (
  employee: CreateEmployeeInput,
): Promise<Employee> => {
  const hashedPassword = await argon2.hash(employee.password);

  const result = await db.query(
    `INSERT INTO employee
        (name, role, hashed_password, email, phonenumber, gender)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, name, role, email,
        phonenumber AS "phoneNumber", gender`,
    [
      employee.name,
      employee.role,
      hashedPassword,
      employee.email,
      employee.phoneNumber,
      employee.gender,
    ],
  );

  return result.rows[0] as Employee;
};

export const getAllEmployees = async (page: number, limit: number) => {
  const offset = (page - 1) * limit;

  const employeesResult = await db.query(
    `SELECT id, name, role, email,
         phonenumber AS "phoneNumber", gender
         FROM employee
         ORDER BY id
         LIMIT $1 OFFSET $2`,
    [limit, offset],
  );
  const countResult = await db.query(`SELECT COUNT(*) FROM employee`);

  const totalEmployees = Number(countResult.rows[0].count);

  const totalPages = Math.ceil(totalEmployees / limit);

  return {
    employees: employeesResult.rows,
    pagination: {
      totalEmployees,
      currentPage: page,
      totalPages,
      limit,
    },
  };
};

export const getEmployeeById = async (id: number): Promise<Employee | null> => {
  const result = await db.query(
    `SELECT id, name, role, email,
         phonenumber AS "phoneNumber", gender
         FROM employee
         WHERE id = $1`,
    [id],
  );

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0] as Employee;
};

export const updateEmployee = async (
  id: number,
  employee: UpdateEmployeeInput,
): Promise<Employee | null> => {
  const fields: string[] = [];
  const values: unknown[] = [];

  if (employee.name !== undefined) {
    values.push(employee.name);
    fields.push(`name = $${values.length}`);
  }

  if (employee.role !== undefined) {
    values.push(employee.role);
    fields.push(`role = $${values.length}`);
  }

  if (employee.email !== undefined) {
    values.push(employee.email);
    fields.push(`email = $${values.length}`);
  }

  if (employee.phoneNumber !== undefined) {
    values.push(employee.phoneNumber);
    fields.push(`phonenumber = $${values.length}`);
  }

  if (employee.gender !== undefined) {
    values.push(employee.gender);
    fields.push(`gender = $${values.length}`);
  }

  if (employee.password !== undefined) {
    const hashedPassword = await argon2.hash(employee.password);

    values.push(hashedPassword);
    fields.push(`hashed_password = $${values.length}`);
  }

  if (fields.length === 0) {
    return getEmployeeById(id);
  }

  values.push(id);

  const result = await db.query(
    `UPDATE employee
         SET ${fields.join(", ")}
         WHERE id = $${values.length}
         RETURNING id, name, role, email,
         phonenumber AS "phoneNumber", gender`,
    values,
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0] as Employee;
};
export const deleteEmployee = async (id: number): Promise<Employee | null> => {
  const result = await db.query(
    `DELETE FROM employee
     WHERE id = $1
     RETURNING id, name, role, email,
     phonenumber AS "phoneNumber", gender`,
    [id],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0] as Employee;
};
