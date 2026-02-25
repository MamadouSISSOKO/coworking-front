// server.js
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- MySQL connection (SQL pour réservations) ---
const db = await mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// --- MongoDB connection (NoSQL pour notifications) ---
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const NotificationSchema = new mongoose.Schema({
  userId: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
});
const Notification = mongoose.model("Notification", NotificationSchema);

// --- Routes Express ---

// Test serveur
app.get("/", (req, res) => {
  res.send("API Coworking fonctionne !");
});

// --- Utilisateurs ---
app.get("/users", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM utilisateurs");
  res.json(rows);
});

app.post("/users", async (req, res) => {
  const { nom, email, password } = req.body;
  await db.query("INSERT INTO utilisateurs (nom, email, password) VALUES (?, ?, ?)", [nom, email, password]);
  res.json({ message: "Utilisateur créé" });
});

// --- Salles ---
app.get("/salles", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM salles");
  res.json(rows);
});

app.post("/salles", async (req, res) => {
  const { nom, capacite, equipements } = req.body;
  await db.query("INSERT INTO salles (nom, capacite, equipements) VALUES (?, ?, ?)", [nom, capacite, equipements]);
  res.json({ message: "Salle ajoutée" });
});

// --- Réservations ---
app.get("/reservations", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM reservations");
  res.json(rows);
});

app.post("/reservations", async (req, res) => {
  const { userId, salleId, date, heure } = req.body;
  await db.query("INSERT INTO reservations (user_id, salle_id, date_reservation, heure) VALUES (?, ?, ?, ?)", [userId, salleId, date, heure]);
  // Notification
  await Notification.create({ userId, message: `Réservation confirmée pour le ${date} à ${heure}` });
  res.json({ message: "Réservation créée" });
});

// --- Notifications ---
app.get("/notifications/:userId", async (req, res) => {
  const notifications = await Notification.find({ userId: req.params.userId }).sort({ createdAt: -1 }).limit(10);
  res.json(notifications);
});

// --- Lancer serveur ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
