CREATE TABLE categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
);

INSERT INTO categories (name) VALUES
('Elbilar'),
('Hybrid'),
('Bensin'),
('Diesel');


CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    brand TEXT,
    sku TEXT UNIQUE,
    price REAL NOT NULL,
    publish_date TEXT,
    category_id INTEGER NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);


INSERT INTO products (name, slug, description, image_url, brand, sku, price, publish_date, category_id) VALUES
('Tesla Model S', 'tesla-model-s', 'Elbil med lång räckvidd och snabb acceleration.', '/assets/images/tesla-model-s.jpg', 'Tesla', 'TES-MODELS', 900000, '2024-01-10', 1),
('BMW iX', 'bmw-ix', 'Lyxig el-SUV med modern design och avancerad teknik.', '/assets/images/bmw-ix.jpg', 'BMW', 'BMW-IX', 850000, '2024-02-05', 1),
('Audi e-tron', 'audi-e-tron', 'Elektrisk SUV med komfort och prestanda.', '/assets/images/audi-e-tron.jpg', 'Audi', 'AUDI-ETRON', 800000, '2024-03-01', 1),
('Porsche Taycan', 'porsche-taycan', 'Sportig elbil med hög prestanda och snygg design.', '/assets/images/porsche-taycan.jpg', 'Porsche', 'POR-TAYCAN', 950000, '2024-04-10', 1),
('Nissan Leaf', 'nissan-leaf', 'Prisvärd elbil med kompakt design och låg driftkostnad.', '/assets/images/nissan-leaf.jpg', 'Nissan', 'NIS-LEAF', 350000, '2024-05-01', 1),
('Volkswagen ID.4', 'volkswagen-id4', 'Praktisk SUV med elektrisk drivlina och modern teknik.', '/assets/images/vw-id4.jpg', 'Volkswagen', 'VW-ID4', 450000, '2024-06-05', 1),
('Ford Mustang Mach-E', 'ford-mustang-mach-e', 'El-SUV med sportig design och kraftfull motor.', '/assets/images/ford-mustang-mach-e.jpg', 'Ford', 'FORD-ME', 700000, '2024-07-01', 1),

('Toyota Corolla Hybrid', 'toyota-corolla-hybrid', 'Populär hybridbil med låg bränsleförbrukning och pålitlig prestanda.', '/assets/images/toyota-corolla-hybrid.jpg', 'Toyota', 'TOY-COR-HYB', 280000, '2024-07-15', 2),
('Volvo XC60 B5', 'volvo-xc60-b5', 'Mellanstor SUV med mildhybridteknik, säkerhet och komfort i toppklass.', '/assets/images/volvo-xc60.jpg', 'Volvo', 'VOL-XC60-B5', 520000, '2024-08-20', 2),
('Ford Kuga Hybrid', 'ford-kuga-hybrid', 'Praktisk SUV med hybridteknik, kombinerar effektivitet och flexibilitet.', '/assets/images/ford-kuga-hybrid.jpg', 'Ford', 'FOR-KUGA-HYB', 370000, '2024-12-01', 2),

('BMW 320i', 'bmw-320i', 'Klassisk sedan med bensinmotor, sportig känsla och hög körglädje.', '/assets/images/bmw-320i.jpg', 'BMW', 'BMW-320I', 430000, '2024-09-10', 3),
('Audi A6 TFSI', 'audi-a6-tfsi', 'Lyxig sedan med bensinmotor, avancerad teknik och premiumkomfort.', '/assets/images/audi-a6-tfsi.jpg', 'Audi', 'AUD-A6-TFSI', 600000, '2024-11-12', 3),

('Volkswagen Golf TDI', 'volkswagen-golf-tdi', 'Kompaktbil med dieselmotor, känd för sin driftsäkerhet och effektivitet.', '/assets/images/vw-golf-tdi.jpg', 'Volkswagen', 'VW-GOLF-TDI', 310000, '2024-10-18', 4);



CREATE TABLE customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    firstname TEXT NOT NULL,
    lastname TEXT NOT NULL,
    customerid TEXT UNIQUE
);

INSERT INTO customers (email, firstname, lastname, customerid) VALUES
('alice@example.com', 'Alice', 'Andersson', 'CUST-001'),
('bob@example.com', 'Bob', 'Bengtsson', 'CUST-002'),
('carol@example.com', 'Carol', 'Carlsson', 'CUST-003');

CREATE TABLE orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_date TEXT NOT NULL,
    total_amount REAL NOT NULL,
    customer_id INTEGER NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

INSERT INTO orders (order_date, total_amount, customer_id) VALUES
('2025-09-01', 900000, 1),  
('2025-09-02', 850000, 2), 
('2025-09-03', 350000, 3);  

CREATE TABLE order_lines (
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

INSERT INTO order_lines (order_id, product_id, quantity) VALUES
(1, 1, 1), 
(2, 2, 1), 
(3, 3, 2); 


CREATE TABLE favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    UNIQUE(customer_id, product_id),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);


ALTER TABLE categories ADD COLUMN slug TEXT UNIQUE;

UPDATE categories SET slug = 'elbilar' WHERE name = 'Elbilar';
UPDATE categories SET slug = 'hybrid' WHERE name = 'Hybrid';
UPDATE categories SET slug = 'bensin' WHERE name = 'Bensin';
UPDATE categories SET slug = 'diesel' WHERE name = 'Diesel';



ALTER TABLE customers ADD COLUMN admin INTEGER DEFAULT 0;

/*Gör så att man kan nå bilderna i backend*/
UPDATE products
SET image_url = 'http://localhost:8000' || image_url
WHERE image_url LIKE '/assets/%';


/*Lägger till bild kolumn i min tabell*/
ALTER TABLE categories ADD COLUMN image_url TEXT;

