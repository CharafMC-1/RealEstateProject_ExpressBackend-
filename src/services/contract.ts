import { db } from "../../config/database.ts";
import type { CreateContractData } from "../../dto/createContractRequest.ts";
import type { UpdateContractData } from "../../dto/updateContractRequest.ts";

export async function createContract(
  data: CreateContractData,
  employee_id: number,
) {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    // 1. Create management record
    const management = await client.query(
      `INSERT INTO managemet (customer_id, employee_id)
             VALUES ($1, $2)
             RETURNING id`,
      [data.customer_id, employee_id],
    );

    const managemet_id = management.rows[0].id;

    // 2. Create contract
    const contract = await client.query(
      `INSERT INTO contract (
                managemet_id, property_id, type,
                expiry_Date, is_expired, totalPrice,
                first_installement, remaining_balance,status
            )
            VALUES ($1, $2, $3, $4, $4::date < CURRENT_DATE,
                    $5, $6, $5::numeric - $6::numeric,$7)
            RETURNING *`,
      [
        managemet_id,
        data.property_id,
        data.type,
        data.expiry_Date,
        data.totalPrice,
        data.first_installement,
        data.status
      ],
    );

    await client.query("COMMIT");

    return contract.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

// This function in order to get all the contracts information
export async function getAllContracts(page: number, limit: number) {
    const offset = (page - 1) * limit;

    const result = await db.query(
        `SELECT
            c.*,
            m.customer_id,
            m.employee_id,
            m.managed_at
         FROM contract c
         INNER JOIN managemet m
            ON c.managemet_id = m.id
         ORDER BY c.id DESC
         LIMIT $1 OFFSET $2`,
        [limit, offset]
    );

    const countResult = await db.query(
        `SELECT COUNT(*) FROM contract`
    );

    const totalRecords = Number(countResult.rows[0].count);

    return {
        contracts: result.rows,
        totalRecords,
        currentPage: page,
        totalPages: Math.ceil(totalRecords / limit)
    };
}
// Get specific contract info
export async function getContractById(id: number) {
  const result = await db.query(
    `SELECT
            c.*,
            m.customer_id,
            m.employee_id,
            m.managed_at
         FROM contract c
         INNER JOIN managemet m
            ON c.managemet_id = m.id
         WHERE c.id = $1`,
    [id],
  );

  return result.rows[0] || null;
}

//Function to update contract
export async function updateContract(id: number, data: UpdateContractData) {
  const result = await db.query(
    `UPDATE contract
         SET property_id = $1,
             type = $2,
             expiry_Date = $3,
             is_expired = ($3::date < CURRENT_DATE),
             totalPrice = $4,
             first_installement = $5,
             remaining_balance = $4::numeric - $5::numeric
         WHERE id = $6
         RETURNING *`,
    [
      data.property_id,
      data.type,
      data.expiry_Date,
      data.totalPrice,
      data.first_installement,
      id,
    ],
  );

  return result.rows[0] || null;
}

//Toggle Contract Status (Active and inactive) to archive the contract rather than deleting it
///Charaf Notes: Case is like if/else statements but inside PostegreSql
export async function toggleContractStatus(id: number) {
  const result = await db.query(
    `UPDATE contract
         SET status = CASE
             WHEN status = 'active' THEN 'inactive'
             ELSE 'active'
         END
         WHERE id = $1
         RETURNING *`,
    [id],
  );

  return result.rows[0] || null;
}

/*

To do: 
-make the DTOs of the types and implement Zod Validations "Done"
-Complete the architecture of this routes which are the routes, controller and use the authentication middleware in the routes

Note that the Archive has to be just available for admin not any normal user can archive a contract also retrieving the
contrtacts info has to be in 2 parts: 
1- if admin then retrieve all contracts
2- if normal employee, retrieve only the contracts that were associated to him


*/
