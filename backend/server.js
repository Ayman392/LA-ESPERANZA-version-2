import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import crypto from "node:crypto";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Midnight Oud",
    inspiredBy: "Inspired by Oud Wood",
    gender: "Men",
    longevity: "8-10 hours",
    sizes: ["30ml", "50ml", "100ml"],
    price: 1290,
    inventory: 72
  },
  {
    id: 2,
    name: "Bloom No. 07",
    inspiredBy: "Inspired by J'adore",
    gender: "Women",
    longevity: "7-9 hours",
    sizes: ["30ml", "50ml", "100ml"],
    price: 1180,
    inventory: 64
  },
  {
    id: 3,
    name: "Amber Muse",
    inspiredBy: "Inspired by Baccarat Rouge 540",
    gender: "Unisex",
    longevity: "10-12 hours",
    sizes: ["30ml", "50ml", "100ml"],
    price: 1490,
    inventory: 51
  }
];

const orders = [
  {
    id: "LE-1048",
    customer: "Nafisa Rahman",
    phone: "+8801700000000",
    paymentMethod: "bKash",
    paymentStatus: "Paid",
    deliveryStatus: "Processing",
    total: 1490
  }
];

function tokenFor(role, subject) {
  return Buffer.from(
    JSON.stringify({
      role,
      sub: subject,
      issuedAt: new Date().toISOString(),
      nonce: crypto.randomUUID()
    })
  ).toString("base64url");
}

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "la-esperanza-api" });
});

app.get("/api/products", (_request, response) => {
  response.json({ products });
});

app.get("/api/products/:id", (request, response) => {
  const product = products.find((item) => item.id === Number(request.params.id));
  if (!product) return response.status(404).json({ message: "Product not found" });
  return response.json({ product });
});

app.post("/api/auth/customer/signup", (request, response) => {
  const { name, phone, email } = request.body;
  response.status(201).json({
    user: { id: crypto.randomUUID(), name, phone, email, role: "customer" },
    token: tokenFor("customer", email || phone)
  });
});

app.post("/api/auth/customer/login", (request, response) => {
  const { email, phone } = request.body;
  response.json({
    user: { id: "customer-demo", name: "Demo Customer", email, phone, role: "customer" },
    token: tokenFor("customer", email || phone || "customer-demo")
  });
});

app.post("/api/auth/admin/login", (request, response) => {
  const { email, password } = request.body;
  if (email !== "admin@laesperanza.bd" || password !== "admin-demo") {
    return response.status(401).json({ message: "Invalid admin credentials" });
  }
  return response.json({
    user: { id: "admin-demo", name: "Owner", email, role: "admin" },
    token: tokenFor("admin", email)
  });
});

app.post("/api/orders", (request, response) => {
  const order = {
    id: `LE-${1000 + orders.length + 49}`,
    paymentStatus: request.body.paymentMethod === "Cash on Delivery" ? "Pending COD" : "Pending verification",
    deliveryStatus: "Pending",
    ...request.body
  };
  orders.unshift(order);
  response.status(201).json({ order });
});

app.get("/api/orders/:id/track", (request, response) => {
  const order = orders.find((item) => item.id === request.params.id);
  if (!order) return response.status(404).json({ message: "Order not found" });
  return response.json({
    order,
    timeline: ["Order placed", "Payment confirmed", "Packed securely", "Out for delivery"]
  });
});

app.get("/api/admin/analytics", (_request, response) => {
  response.json({
    totalSales: 870000,
    dailyRevenue: 34800,
    monthlyRevenue: 612000,
    orders: 1048,
    pendingOrders: 92,
    completedOrders: 846,
    cancelledOrders: 31,
    customers: 6420,
    paymentStatus: { paid: 812, pending: 17, cod: 219 },
    deliveryStatus: { pending: 92, processing: 126, delivered: 846 },
    bestSellingProducts: products
  });
});

app.listen(port, () => {
  console.log(`LA ESPERANZA API running on http://127.0.0.1:${port}`);
});
