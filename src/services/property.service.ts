import { db } from "../../config/database.js";
export interface CreatePropertyInput {
  name: string;
  price: number;
  is_furnished: boolean;
  location: string;
  area: number;
  rooms_number?: number | null;
  floor: number;
  is_sold?: boolean;
  is_rent?: boolean;
  owner?: string | null;
}
export interface UpdatePropertyInput {
  name: string;
  price: number;
  is_furnished: boolean;
  location: string;
  area: number;
  rooms_number: number | null;
  floor: number;
  is_sold: boolean;
  is_rent: boolean;
  owner: string | null;
}
export interface Property {
  id: number;
  name: string;
  price: number;
  is_furnished: boolean;
  location: string;
  area: number;
  rooms_number: number | null;
  floor: number;
  is_sold: boolean | null;
  is_rent: boolean | null;
  owner: string | null;
}

export async function createProperty(property: CreatePropertyInput) {
  const result = await db.query(
    `INSERT INTO property (name,price,is_furnished,location,area,rooms_number,floor,is_sold,is_rent,owner)
          VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
          Returning *
        `,
    [
      property.name,
      property.price,
      property.is_furnished,
      property.location,
      property.area,
      property.rooms_number ?? null,
      property.floor,
      property.is_sold ?? false,
      property.is_rent ?? false,
      property.owner ?? null,
    ],
  );
  return result.rows[0] as Property;
}
export async function getAllProperties(page: number, limit: number) {
  const offset = (page - 1) * limit;
  const result = await db.query(
    `SELECT * FROM property 
    order by id
    LIMIT $1 OFFSET $2
    `,
    [limit, offset],
  );
  const countResult = await db.query(`SELECT COUNT(*) FROM property`);
  const totalProperties = Number(countResult.rows[0].count);
  const totalPages = Math.ceil(totalProperties / limit);

  return {
    properties: result.rows,
    pagination: {
      totalProperties,
      currentPage: page,
      totalPages,
      limit,
    },
  };
}
export async function getPropertyById(id: number) {
  const result = await db.query(`SELECT * from property where id=$1`, [id]);
  return (result.rows[0] as Property) || null;
}
export async function updateProperty(
  id: number,
  property: UpdatePropertyInput,
) {
  const result = await db.query(
    `UPDATE property
     SET name = $1,
         price = $2,
         is_furnished = $3,
         location = $4,
         area = $5,
         rooms_number = $6,
         floor = $7,
         is_sold = $8,
         is_rent = $9,
         owner = $10
     WHERE id = $11
     RETURNING *`,
    [
      property.name,
      property.price,
      property.is_furnished,
      property.location,
      property.area,
      property.rooms_number,
      property.floor,
      property.is_sold,
      property.is_rent,
      property.owner,
      id,
    ],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0] as Property;
}
export async function deleteProperty(id: number) {
  const property = await db.query(
    `SELECT id, is_sold, is_rent FROM property WHERE id=$1`,
    [id],
  );

  if (property.rows.length === 0) {
    return null;
  }

  if (property.rows[0].is_sold || property.rows[0].is_rent) {
    throw new Error("Cannot delete a sold or rented property");
  }

  const result = await db.query(
    `DELETE FROM property WHERE id=$1 RETURNING id`,
    [id],
  );

  return result.rows[0] || null;
}
