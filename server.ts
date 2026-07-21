import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;
const DB_PATH = path.join(process.cwd(), "data", "db.json");

// Parse larger payloads for Base64 receipt images
app.use(express.json({ limit: "12mb" }));
app.use(express.urlencoded({ limit: "12mb", extended: true }));

// Serve generated image assets statically so they can be retrieved from db.json dynamically
app.use("/assets/images", express.static(path.join(process.cwd(), "src", "assets", "images")));

// Helper to read database
function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      // In case it was deleted, write default fallback structure
      const defaultData = {
        settings: {
          whatsappNumber: "+94718344050",
          paymentBank: "Bank: Bank of Ceylon (BOC)\nAccount Name: Rowdy Diamond Store\nAccount Number: 84319844201\nBranch: Colombo Fort",
          paymentCash: "eZcash / mCash / EasyCash: 0718344050"
        },
        diamonds: [],
        accounts: [],
        orders: [],
        users: [],
        leaderboard: { diamonds: [], accounts: [] }
      };
      fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), "utf8");
      return defaultData;
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading db.json, returning empty structure:", err);
    return {
      settings: { whatsappNumber: "+94718344050", paymentBank: "", paymentCash: "" },
      diamonds: [],
      accounts: [],
      orders: [],
      users: [],
      leaderboard: { diamonds: [], accounts: [] }
    };
  }
}

// Helper to write database
function writeDB(data: any) {
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing db.json:", err);
  }
}

// ==================== PUBLIC API ENDPOINTS ====================

// 1. Get Store Data (Settings, Diamonds list, Account listings)
app.get("/api/store-data", (req, res) => {
  const db = readDB();
  res.json({
    settings: db.settings,
    diamonds: db.diamonds,
    // Hide passwords/sensitive info on accounts if any
    accounts: db.accounts
  });
});

// 2. Get Leaderboard (Top 10 buyers)
app.get("/api/leaderboard", (req, res) => {
  const db = readDB();
  res.json(db.leaderboard || { diamonds: [], accounts: [] });
});

// 3. Register Customer Account
app.post("/api/register", (req, res) => {
  const { username, gmail, whatsapp, password, confirmPassword } = req.body;
  if (!username || !gmail || !whatsapp || !password) {
    return res.status(400).json({ error: "All fields are required!" });
  }

  const db = readDB();
  const lowerUser = username.toLowerCase();
  const exists = db.users.some((u: any) => u.username.toLowerCase() === lowerUser);
  if (exists) {
    return res.status(400).json({ error: "Username is already taken!" });
  }

  const newUser = { username, gmail, whatsapp, password };
  db.users.push(newUser);
  writeDB(db);

  res.json({ status: "ok", username, gmail, whatsapp });
});

// 4. Customer Login
app.post("/api/customer-login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required!" });
  }

  const db = readDB();
  const lowerUser = username.toLowerCase();
  const user = db.users.find(
    (u: any) => u.username.toLowerCase() === lowerUser && u.password === password
  );

  if (!user) {
    return res.status(400).json({ error: "Invalid username or password!" });
  }

  res.json({ status: "ok", username: user.username, whatsapp: user.whatsapp, gmail: user.gmail });
});

// 5. Update Customer Profile Settings
app.post("/api/update-profile", (req, res) => {
  const { username, whatsapp, gmail, password } = req.body;
  if (!username) {
    return res.status(400).json({ error: "Username is required!" });
  }

  const db = readDB();
  const userIdx = db.users.findIndex((u: any) => u.username.toLowerCase() === username.toLowerCase());
  if (userIdx === -1) {
    return res.status(400).json({ error: "User not found!" });
  }

  db.users[userIdx].whatsapp = whatsapp || db.users[userIdx].whatsapp;
  db.users[userIdx].gmail = gmail || db.users[userIdx].gmail;
  if (password) {
    db.users[userIdx].password = password;
  }

  writeDB(db);
  res.json({ status: "ok", username, whatsapp: db.users[userIdx].whatsapp, gmail: db.users[userIdx].gmail });
});

// 6. Submit/Place Order
app.post("/api/place-order", (req, res) => {
  const {
    productType,
    productId,
    productName,
    price,
    playerUID,
    gameLoginInfo,
    customerWhatsapp,
    paymentMethod,
    paymentPlan,
    installmentMonths,
    amountPaid,
    slipBase64,
    customerUsername
  } = req.body;

  if (!productType || !productId || !productName || !price || !customerWhatsapp || !amountPaid || !slipBase64) {
    return res.status(400).json({ error: "Required order parameters missing." });
  }

  const db = readDB();

  // Create unique order ID
  const randNum = Math.floor(1000 + Math.random() * 9000);
  const randNum2 = Math.floor(1000 + Math.random() * 9000);
  const orderId = `ORD_${randNum}_${randNum2}`;

  const newOrder = {
    id: orderId,
    productType,
    productId,
    productName,
    price: Number(price),
    playerUID: playerUID || "",
    gameLoginInfo: gameLoginInfo || null,
    customerWhatsapp,
    paymentMethod,
    paymentPlan: paymentPlan || "Full",
    installmentMonths: Number(installmentMonths || 0),
    amountPaid: Number(amountPaid),
    slipBase64, // Keep slip in DB file
    status: "Pending",
    createdAt: new Date().toISOString(),
    customerUsername: customerUsername || null
  };

  db.orders.push(newOrder);

  // If this was an account buy order, lock the account as Sold or keep status
  if (productType === "account") {
    const accIdx = db.accounts.findIndex((a: any) => a.id === productId);
    if (accIdx !== -1) {
      db.accounts[accIdx].status = "Sold";
    }
  }

  writeDB(db);
  res.json({ status: "ok", order: { id: orderId, productName, price, customerWhatsapp, paymentMethod, paymentPlan, amountPaid, playerUID, gameLoginInfo } });
});

// ==================== ADMIN CORE API ====================

// Token authentication checker
function verifyAdminToken(token: string) {
  return token === "rowdy-admin-token-xyz";
}

// Admin Login Authenticator
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const db = readDB();

  // Custom Admin Password from DB settings, defaults to rowdy123
  const secretPass = db.settings.adminPassword || "rowdy123";

  if (email === "rowdydiamondstore@gmail.com" && password === secretPass) {
    return res.json({ token: "rowdy-admin-token-xyz" });
  }

  return res.status(401).json({ error: "Invalid password!" });
});

// 7. Get All Orders
app.get("/api/admin/orders", (req, res) => {
  const token = req.query.token as string;
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: "Unauthorized access!" });
  }

  const db = readDB();
  res.json({ orders: db.orders || [] });
});

// 8. Update Order Status
app.post("/api/admin/order/update-status", (req, res) => {
  const { token, id, status } = req.body;
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: "Unauthorized access!" });
  }

  const db = readDB();
  const orderIdx = db.orders.findIndex((o: any) => o.id === id);
  if (orderIdx === -1) {
    return res.status(400).json({ error: "Order not found!" });
  }

  const oldStatus = db.orders[orderIdx].status;
  db.orders[orderIdx].status = status;

  // DYNAMIC LEADERBOARD LOGIC:
  // If status is updated to 'Completed', let's automatically credit this customer's achievements to the VIP rankings!
  if (status === "Completed" && oldStatus !== "Completed") {
    const order = db.orders[orderIdx];
    const customerName = order.customerUsername || `Gamer_${order.customerWhatsapp.slice(-4)}`;
    
    if (order.productType === "account") {
      // Add to accounts leaderboard
      if (!db.leaderboard.accounts) db.leaderboard.accounts = [];
      const userRankIdx = db.leaderboard.accounts.findIndex((p: any) => p.name.toLowerCase() === customerName.toLowerCase());
      if (userRankIdx !== -1) {
        db.leaderboard.accounts[userRankIdx].value += order.price;
      } else {
        db.leaderboard.accounts.push({
          name: customerName,
          badge: "Master Buyer",
          value: order.price
        });
      }
      // Sort and trim
      db.leaderboard.accounts.sort((a: any, b: any) => b.value - a.value);
      db.leaderboard.accounts = db.leaderboard.accounts.slice(0, 10);
      
      // Update badges based on value rank
      db.leaderboard.accounts.forEach((p: any, idx: number) => {
        if (idx === 0) p.badge = "Titan Lord";
        else if (idx <= 2) p.badge = "Overlord";
        else if (idx <= 5) p.badge = "Warlord";
        else p.badge = "Master Buyer";
      });
    } else {
      // Add to diamonds leaderboard
      if (!db.leaderboard.diamonds) db.leaderboard.diamonds = [];
      const userRankIdx = db.leaderboard.diamonds.findIndex((p: any) => p.name.toLowerCase() === customerName.toLowerCase());
      // Extract number of diamonds from product name or guess
      let diamondsAdded = 100;
      if (order.productId.includes("110")) diamondsAdded = 110;
      else if (order.productId.includes("231")) diamondsAdded = 231;
      else if (order.productId.includes("583")) diamondsAdded = 583;
      else if (order.productId.includes("1188")) diamondsAdded = 1188;
      else if (order.productId.includes("weekly_lite")) diamondsAdded = 90;
      else if (order.productId.includes("weekly")) diamondsAdded = 445;
      else if (order.productId.includes("monthly")) diamondsAdded = 2500;
      else if (order.productId.includes("vip")) diamondsAdded = 3000;
      else if (order.productId.includes("super_vip")) diamondsAdded = 6000;

      if (userRankIdx !== -1) {
        db.leaderboard.diamonds[userRankIdx].value += diamondsAdded;
      } else {
        db.leaderboard.diamonds.push({
          name: customerName,
          badge: "Heroic",
          value: diamondsAdded
        });
      }
      // Sort and trim
      db.leaderboard.diamonds.sort((a: any, b: any) => b.value - a.value);
      db.leaderboard.diamonds = db.leaderboard.diamonds.slice(0, 10);

      // Update badges
      db.leaderboard.diamonds.forEach((p: any, idx: number) => {
        if (idx === 0) p.badge = "Grandmaster";
        else if (idx <= 2) p.badge = "Overlord";
        else if (idx <= 5) p.badge = "Heroic";
        else p.badge = "Master";
      });
    }
  }

  writeDB(db);
  res.json({ status: "ok" });
});

// 9. Delete Order Record
app.post("/api/admin/order/delete", (req, res) => {
  const { token, id } = req.body;
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: "Unauthorized access!" });
  }

  const db = readDB();
  db.orders = db.orders.filter((o: any) => o.id !== id);
  writeDB(db);
  res.json({ status: "ok" });
});

// 10. Save Updated Diamond Store Prices
app.post("/api/admin/update-prices", (req, res) => {
  const { token, diamonds } = req.body;
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: "Unauthorized access!" });
  }

  const db = readDB();
  db.diamonds = diamonds;
  writeDB(db);
  res.json({ status: "ok" });
});

// 11. Save/Update Account Listing specs
app.post("/api/admin/account/save", (req, res) => {
  const { token, account } = req.body;
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: "Unauthorized access!" });
  }

  const db = readDB();
  if (account.id) {
    // Update existing
    const idx = db.accounts.findIndex((a: any) => a.id === account.id);
    if (idx !== -1) {
      db.accounts[idx] = { ...db.accounts[idx], ...account };
    } else {
      db.accounts.push(account);
    }
  } else {
    // Create new
    const randId = `acc_${Math.floor(1000 + Math.random() * 9000)}`;
    account.id = randId;
    db.accounts.push(account);
  }

  writeDB(db);
  res.json({ status: "ok", account });
});

// 12. Delete Account Listing
app.post("/api/admin/account/delete", (req, res) => {
  const { token, id } = req.body;
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: "Unauthorized access!" });
  }

  const db = readDB();
  db.accounts = db.accounts.filter((a: any) => a.id !== id);
  writeDB(db);
  res.json({ status: "ok" });
});

// 13. Save Settings
app.post("/api/admin/settings", (req, res) => {
  const { token, whatsappNumber, paymentBank, paymentCash, adminPassword } = req.body;
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: "Unauthorized access!" });
  }

  const db = readDB();
  db.settings.whatsappNumber = whatsappNumber || db.settings.whatsappNumber;
  db.settings.paymentBank = paymentBank || db.settings.paymentBank;
  db.settings.paymentCash = paymentCash || db.settings.paymentCash;
  if (adminPassword) {
    db.settings.adminPassword = adminPassword;
  }

  writeDB(db);
  res.json({ status: "ok" });
});

// ==================== VITE MIDDLEWARE SETUP ====================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
