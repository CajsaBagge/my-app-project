import express from "express";
import Database from "better-sqlite3";
import { v4 as uuidv4 } from "uuid";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public/assets/images/");
  },
  filename: (req, file, cb) => {
    // Lägg till timestamp för unik filnamn
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});
const upload = multer({ storage });

const categoryStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public/assets/images/categories");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, `${req.body.name}-${uniqueSuffix}`);
  },
});
const categoryUpload = multer({ storage: categoryStorage });


function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')      // mellanslag → bindestreck
    .replace(/[^\w\-]+/g, '')  // ta bort ogiltiga tecken
    .replace(/\-\-+/g, '-');   // flera bindestreck → ett
}

const db = new Database('./db/mydatabase.db', {
  verbose: console.log
});

const app = express();
const port = 8000;

app.use("/assets", express.static("public/assets"));



app.use(express.json());

// ======================
// PRODUCTS
// ======================
app.get("/api/products", (req, res) => {
  const search = req.query.search;

  let products;

  if (search) {
    // Filtrera på namn eller brand med LIKE
    products = db.prepare(`
      SELECT p.*, c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE LOWER(p.name) LIKE '%' || LOWER(?) || '%'
         OR LOWER(p.brand) LIKE '%' || LOWER(?) || '%'
    `).all(search, search);
  } else {
    // Hämta alla produkter om ingen search-parameter finns
    products = db.prepare(`
      SELECT p.*, c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `).all();
  }

  res.json(products);
});

app.get("/api/products/:slug", (req, res) => {
  const product = db.prepare(`
    SELECT p.*, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.slug = ?
  `).get(req.params.slug);

  res.json(product);
});

app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;

  try {
    const stmt = db.prepare("DELETE FROM products WHERE id = ?");
    const result = stmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Produkten hittades inte" });
    }

    res.json({ message: "Produkten raderad", deletedId: id });
  } catch (error) {
    console.error("Fel vid radering:", error);
    res.status(500).json({ error: "Något gick fel på servern" });
  }
});

app.post("/api/products", upload.single("image"), (req, res) => {
  try {
    const { name, description, brand, sku, price, publish_date, category_id } = req.body;
   const image_url = req.file 
  ? `${req.protocol}://${req.get("host")}/assets/images/${req.file.filename}` 
  : null;
    const slug = slugify(name);

    const stmt = db.prepare(`
      INSERT INTO products (name, description, image_url, brand, sku, price, publish_date, category_id, slug)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(name, description, image_url, brand, sku, price, publish_date, category_id, slug);

    res.status(201).json({ message: "Produkt skapad", productId: result.lastInsertRowid });
  } catch (error) {
    console.error("Fel vid skapande av produkt:", error);
    res.status(500).json({ error: "Något gick fel vid skapande av produkt" });
  }
});



// ======================
// CATEGORIES
// ======================

app.get("/api/categories/:slug/products", (req, res) => {
  const products = db.prepare(`
    SELECT p.*, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE c.slug = ?
  `).all(req.params.slug);

  res.json(products);
});

app.get("/api/categories", (req, res) => {
  const categories = db.prepare("SELECT * FROM categories").all();
  res.json(categories);
});

app.post("/api/categories", categoryUpload.single("image"), (req, res) => {
  try {
    const { name } = req.body;
    const slug = slugify(name); 

    const image_url = req.file
      ? `${req.protocol}://${req.get("host")}/assets/images/categories/${req.file.filename}`
      : null;

    const stmt = db.prepare(`
      INSERT INTO categories (name, slug, image_url)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(name, slug, image_url);

    res.status(201).json({ message: "Kategori skapad", categoryId: result.lastInsertRowid });
  } catch (error) {
    console.error("Fel vid skapande av kategori:", error);
    res.status(500).json({ error: "Något gick fel vid skapande av kategori" });
  }
});

app.delete("/api/categories/:id", (req, res) => {
  try {
    const { id } = req.params;
    const stmt = db.prepare("DELETE FROM categories WHERE id = ?");
    const result = stmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Kategorin hittades inte" });
    }

    res.json({ message: "Kategori raderad", deletedId: id });
  } catch (error) {
    console.error("Fel vid radering av kategori:", error);
    res.status(500).json({ error: "Något gick fel" });
  }
});


// ======================
// CUSTOMERS
// ======================
app.get("/api/customers", (req, res) => {
  const customers = db.prepare("SELECT * FROM customers").all();
  res.json(customers);
});

app.get("/api/customers/:id", (req, res) => {
  const customer = db.prepare("SELECT * FROM customers WHERE id = ?").get(req.params.id);
  res.json(customer);
});

app.post("/api/register", (req, res) => {
  const { email, password, firstname, lastname } = req.body;

  try {
    const existingUser = db.prepare("SELECT * FROM customers WHERE email = ?").get(email);
    if (existingUser) return res.status(400).json({ error: "Email är redan registrerat" });

    const customerid = "CUST-" + uuidv4().slice(0, 8);

    const stmt = db.prepare(`
      INSERT INTO customers (email, firstname, lastname, password, customerid)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(email, firstname, lastname, password, customerid);

    res.status(201).json({
      message: "Användare registrerad",
      userId: result.lastInsertRowid,
      customerid
    });
  } catch (error) {
    console.error("Fel vid registrering:", error);
    res.status(500).json({ error: "Något gick fel på servern" });
  }
});

// ======================
// LOGIN
// ======================
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  try {
    const user = db.prepare("SELECT * FROM customers WHERE email = ?").get(email);

    if (!user) return res.status(400).json({ error: "Felaktigt email" });
    if (user.password !== password) return res.status(400).json({ error: "Felaktigt lösenord" });

    res.json({ message: "Login lyckades", user });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Något gick fel på servern" });
  }
});


// ======================
// ORDERS
// ======================
app.get("/api/orders", (req, res) => {
  const orders = db.prepare("SELECT * FROM orders").all();
  res.json(orders);
});

app.get("/api/orders/:id", (req, res) => {
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(req.params.id);
  res.json(order);
});

app.post("/api/orders", (req, res) => {
  const { orderDate, totalAmount, customerId, orderLines } = req.body;


  if (!orderLines || orderLines.length === 0) {
    return res.status(400).json({ error: "Varukorgen är tom." });
  }

  try {

    const insertOrder = db.prepare(`
      INSERT INTO orders (order_date, total_amount, customer_id)
      VALUES (?, ?, ?)
    `);

    const insertOrderLine = db.prepare(`
      INSERT INTO order_lines (order_id, product_id, quantity)
      VALUES (?, ?, ?)
    `);


    const createOrderTransaction = db.transaction((orderLines, customerId, totalAmount) => {
      const orderResult = insertOrder.run(orderDate, totalAmount, customerId);
      const orderId = orderResult.lastInsertRowid;

      orderLines.forEach(item => {
        insertOrderLine.run(orderId, item.productId, item.quantity);
      });

      return orderId;
    });


    const orderId = createOrderTransaction(orderLines, customerId, totalAmount);


    res.status(201).json({ createdId: orderId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Något gick fel vid skapande av order." });
  }
});

// ======================
// ORDER_LINES
// ======================
app.get("/api/order_lines", (req, res) => {
  const orderLines = db.prepare("SELECT * FROM order_lines").all();
  res.json(orderLines);
});

app.get("/api/order_lines/:order_id", (req, res) => {
  const orderLines = db.prepare("SELECT * FROM order_lines WHERE order_id = ?").all(req.params.order_id);
  res.json(orderLines);
});

// ======================
// FAVORITE
// ======================

app.get("/api/favorites/:customerId", (req, res) => {
  const customerId = req.params.customerId;

  const favorites = db.prepare(`
    SELECT p.* 
    FROM favorites f
    JOIN products p ON f.product_id = p.id
    WHERE f.customer_id = ?
  `).all(customerId);

  res.json(favorites);
});


app.post("/api/favorites", (req, res) => {

  const { customerId, productId } = req.body;

  try {

    const stmt = db.prepare(`
      INSERT OR IGNORE INTO favorites (customer_id, product_id)
      VALUES (?, ?)
    `);
    stmt.run(customerId, productId);


    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(productId);

    res.status(201).json(product);
  } catch (error) {
    console.error("Fel vid tillägg av favorit:", error);
    res.status(500).json({ error: "Något gick fel" });
  }
});

app.delete("/api/favorites", (req, res) => {
  const { customerId, productId } = req.body;

  try {

    const stmt = db.prepare(`
      DELETE FROM favorites
      WHERE customer_id = ? AND product_id = ?
    `);
    stmt.run(customerId, productId);

    res.json({ productId });
  } catch (error) {
    console.error("Fel vid borttagning av favorit:", error);
    res.status(500).json({ error: "Något gick fel" });
  }
});

// ======================
// ADMIN
// ======================
app.post("/api/admin/login", (req, res) => {
  const { email, password } = req.body;

  try {
    // Hämta användaren
    const user = db.prepare("SELECT * FROM customers WHERE email = ?").get(email);

    if (!user) return res.status(400).json({ error: "Felaktigt email" });
    if (user.password !== password) return res.status(400).json({ error: "Felaktigt lösenord" });

    // Extra check: är användaren admin?
    if (user.admin !== 1) {
      return res.status(403).json({ error: "Åtkomst nekad: du är inte admin" });
    }

    res.json({ message: "Admin login lyckades", user });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ error: "Något gick fel på servern" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});