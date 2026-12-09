
CREATE TABLE customer(
    id SERIAL PRIMARY KEY ,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phoneNumber INTEGER UNIQUE NOT NULL,
    gender TEXT NOT NULL,
    password_hash TEXT NOT NULL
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
    CONSTRAINT property_owner_status_check CHECK (
    (
        owner IS NULL
        AND is_rent = FALSE
        AND is_sold = FALSE
    )
    OR
    (
        owner IS NOT NULL
        AND (
            (is_rent = TRUE AND is_sold = FALSE)
            OR
            (is_rent = FALSE AND is_sold = TRUE)
        )
    )
)
    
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
    status TEXT NOT NULL,
    type TEXT NOT NULL,
    expiry_Date DATE NOT NULL,
    is_expired BOOLEAN NOT NULL,
    totalPrice NUMERIC NOT NULL,
    first_installement NUMERIC NOT NULL,
    remaining_balance NUMERIC ,
    FOREIGN KEY (property_id)  REFERENCES property(id),
    FOREIGN KEY (managemet_id) REFERENCES managemet(id)

);