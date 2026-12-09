import argon2 from 'argon2';
import { db } from '../config/database.js';

// Run once to create the first employee (nobody can log in as an employee before this).
// npx tsx scripts/createFirstEmployee.ts "Ali Hassan" ali@example.com MyPassword123 70123456 Male Manager

const [name, email, password, phone, gender, jobTitle = 'Manager'] = process.argv.slice(2);
const phoneNumber = Number(phone);

if (!name || !email || !password || !phone || !gender) {
    console.log('Usage: npx tsx scripts/createFirstEmployee.ts "<name>" <email> <password> <phoneNumber> <Male|Female> [jobTitle]');
    process.exit(1);
}
if (password.length < 8) {
    console.log('Password must be at least 8 characters');
    process.exit(1);
}
if (gender !== 'Male' && gender !== 'Female') {
    console.log('Gender must be Male or Female');
    process.exit(1);
}
if (!Number.isInteger(phoneNumber) || phoneNumber <= 0 || phoneNumber > 2147483647) {
    console.log('Phone number must be a positive whole number');
    process.exit(1);
}

try {
    const count = await db.query('SELECT COUNT(*) FROM employee');
    if (Number(count.rows[0].count) > 0) {
        console.log('An employee already exists. Create more employees with POST /api/employees.');
    } else {
        const hash = await argon2.hash(password);
        await db.query(
            `INSERT INTO employee (name, role, hashed_password, email, phonenumber, gender)
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [name, jobTitle, hash, email.toLowerCase(), phoneNumber, gender],
        );
        console.log(`First employee created: ${email.toLowerCase()}`);
    }
} catch (error) {
    console.error('Could not create the employee:', error);
    process.exitCode = 1;
} finally {
    await db.end();
}
