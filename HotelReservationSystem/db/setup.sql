-- Drop old tables
DROP TABLE IF EXISTS reservations;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS rooms;

-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_number TEXT NOT NULL,
    floor INTEGER NOT NULL,
    type TEXT NOT NULL,
    price REAL NOT NULL,
    status TEXT DEFAULT 'available'
);

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT
);

-- Create reservations table
CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL,
    room_id INTEGER NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    FOREIGN KEY(customer_id) REFERENCES customers(id),
    FOREIGN KEY(room_id) REFERENCES rooms(id)
);

-- Floor 1 (22 rooms)
INSERT INTO rooms (room_number, floor, type, price) VALUES
('101', 1, 'Single', 2000),
('102', 1, 'Double', 3000),
('103', 1, 'Single', 2000),
('104', 1, 'Double', 3000),
('105', 1, 'Suite', 5000),
('106', 1, 'Single', 2000),
('107', 1, 'Double', 3000),
('108', 1, 'Single', 2000),
('109', 1, 'Double', 3000),
('110', 1, 'Suite', 5000),
('111', 1, 'Single', 2000),
('112', 1, 'Double', 3000),
('113', 1, 'Single', 2000),
('114', 1, 'Double', 3000),
('115', 1, 'Suite', 5000),
('116', 1, 'Single', 2000),
('117', 1, 'Double', 3000),
('118', 1, 'Single', 2000),
('119', 1, 'Double', 3000),
('120', 1, 'Suite', 5000),
('121', 1, 'Single', 2000),
('122', 1, 'Double', 3000);

-- Floor 2 (22 rooms)
INSERT INTO rooms (room_number, floor, type, price) VALUES
('201', 2, 'Single', 2000),
('202', 2, 'Double', 3000),
('203', 2, 'Single', 2000),
('204', 2, 'Double', 3000),
('205', 2, 'Suite', 5000),
('206', 2, 'Single', 2000),
('207', 2, 'Double', 3000),
('208', 2, 'Single', 2000),
('209', 2, 'Double', 3000),
('210', 2, 'Suite', 5000),
('211', 2, 'Single', 2000),
('212', 2, 'Double', 3000),
('213', 2, 'Single', 2000),
('214', 2, 'Double', 3000),
('215', 2, 'Suite', 5000),
('216', 2, 'Single', 2000),
('217', 2, 'Double', 3000),
('218', 2, 'Single', 2000),
('219', 2, 'Double', 3000),
('220', 2, 'Suite', 5000),
('221', 2, 'Single', 2000),
('222', 2, 'Double', 3000);

-- Floor 3 (22 rooms)
INSERT INTO rooms (room_number, floor, type, price) VALUES
('301', 3, 'Single', 2000),
('302', 3, 'Double', 3000),
('303', 3, 'Single', 2000),
('304', 3, 'Double', 3000),
('305', 3, 'Suite', 5000),
('306', 3, 'Single', 2000),
('307', 3, 'Double', 3000),
('308', 3, 'Single', 2000),
('309', 3, 'Double', 3000),
('310', 3, 'Suite', 5000),
('311', 3, 'Single', 2000),
('312', 3, 'Double', 3000),
('313', 3, 'Single', 2000),
('314', 3, 'Double', 3000),
('315', 3, 'Suite', 5000),
('316', 3, 'Single', 2000),
('317', 3, 'Double', 3000),
('318', 3, 'Single', 2000),
('319', 3, 'Double', 3000),
('320', 3, 'Suite', 5000),
('321', 3, 'Single', 2000),
('322', 3, 'Double', 3000);
