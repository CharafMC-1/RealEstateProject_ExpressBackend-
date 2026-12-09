import { db } from "../../config/database.ts";

//create a new refresh token
export const storeRefreshToken = async (
  employeeId: number,
  tokenHash: string,
  expiresAt: Date,
): Promise<void> => {
  await db.query(
    `INSERT INTO refresh_tokens 
        (employee_id, token_hash, expires_at)
        VALUES ($1, $2, $3)`,
    [employeeId, tokenHash, expiresAt],
  );
};

//search for a specific refresh token insidfe the db
export const findRefreshToken = async (tokenHash: string) => {
  const result = await db.query(
    `SELECT * FROM refresh_tokens
         WHERE token_hash = $1
         AND expires_at > CURRENT_TIMESTAMP`,
    [tokenHash],
  );

  return result.rows[0] || null;
};

//delete a refresh token
export const deleteRefreshToken = async (tokenHash: string): Promise<void> => {
  await db.query(
    `DELETE FROM refresh_tokens
         WHERE token_hash = $1`,
    [tokenHash],
  );
};
