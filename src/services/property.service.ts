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
  name?: string;
  price?: number;
  is_furnished?: boolean;
  location?: string;
  area?: number;
  rooms_number?: number | null;
  floor?: number;
  is_sold?: boolean;
  is_rent?: boolean;
  owner?: string | null;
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
  const fields: string[] = [];
  const values: unknown[] = [];

  if (property.name !== undefined) {
    values.push(property.name);
    fields.push(`name = $${values.length}`);
  }

  if (property.price !== undefined) {
    values.push(property.price);
    fields.push(`price = $${values.length}`);
  }

  if (property.is_furnished !== undefined) {
    values.push(property.is_furnished);
    fields.push(`is_furnished = $${values.length}`);
  }

  if (property.location !== undefined) {
    values.push(property.location);
    fields.push(`location = $${values.length}`);
  }

  if (property.area !== undefined) {
    values.push(property.area);
    fields.push(`area = $${values.length}`);
  }

  if (property.rooms_number !== undefined) {
    values.push(property.rooms_number);
    fields.push(`rooms_number = $${values.length}`);
  }

  if (property.floor !== undefined) {
    values.push(property.floor);
    fields.push(`floor = $${values.length}`);
  }

  if (property.is_sold !== undefined) {
    values.push(property.is_sold);
    fields.push(`is_sold = $${values.length}`);
  }

  if (property.is_rent !== undefined) {
    values.push(property.is_rent);
    fields.push(`is_rent = $${values.length}`);
  }

  if (property.owner !== undefined) {
    values.push(property.owner);
    fields.push(`owner = $${values.length}`);
  }

  if (fields.length === 0) {
    return getPropertyById(id);
  }

  values.push(id);

  const result = await db.query(
    `UPDATE property
     SET ${fields.join(", ")}
     WHERE id = $${values.length}
     RETURNING *`,
    values,
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0] as Property;
}

export async function deleteProperty(id: number) {
  const result = await db.query(
    `DELETE from property where id=$1 returning id`,
    [id],
  );
  return result.rows[0] || null;
}
