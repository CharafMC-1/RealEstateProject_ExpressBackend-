
CREATE TABLE customer(
    id SERIAL PRIMARY KEY ,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phoneNumber INTEGER UNIQUE NOT NULL,
    gender TEXT NOT NULL
);

CREATE TABLE employee(
    id  SERIAL PRIMARY KEY ,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    hashed_password TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phoneNumber INTEGER UNIQUE NOT NULL,
    gender TEXT NOT NULL
);

CREATE TABLE property(
    id  SERIAL PRIMARY KEY ,
    name TEXT NOT NULL,
    price NUMERIC NOT NULL,
    is_furnished BOOLEAN NOT NULL,
    location TEXT NOT NULL,
    area NUMERIC NOT NULL,
    rooms_number INTEGER,
    floor INTEGER NOT NULL,
    is_sold BOOLEAN DEFAULT FALSE,
    is_rent BOOLEAN DEFAULT FALSE,
    owner TEXT DEFAULT NULL
    
    );
CREATE TABLE managemet (
    id SERIAL PRIMARY KEY ,
    customer_id INTEGER NOT NULL,
    employee_id INTEGER NOT NULL,
    managed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id)  REFERENCES customer(id),
    FOREIGN KEY (employee_id)  REFERENCES employee(id)
);
CREATE TABLE contract(
    id  SERIAL PRIMARY KEY ,
    managemet_id INTEGER NOT NULL,
    property_id INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    type TEXT NOT NULL,
    expiry_Date DATE NOT NULL,
    is_expired BOOLEAN NOT NULL,
    totalPrice NUMERIC NOT NULL,
    first_installement NUMERIC NOT NULL,
    remaining_balance NUMERIC ,
    FOREIGN KEY (property_id)  REFERENCES property(id),
    FOREIGN KEY (managemet_id) REFERENCES managemet(id)

);

-- Refresh Token Table
CREATE TABLE refresh_tokens (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employee(id) ON DELETE CASCADE
);