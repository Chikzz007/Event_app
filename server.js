const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 🔗 MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Chikzz",
    database: "eventDB"
});

db.connect(err => {
    if (err) console.log(err);
    else console.log("✅ MySQL Connected");
});

const MAX_SEATS = 99;

// 🚀 Register API
app.post("/register", (req, res) => {
    const { username, regno, email, phone } = req.body;

    if (!/^[A-Za-z ]+$/.test(username))
        return res.send("Invalid username");

    if (!/^[A-Za-z0-9]+$/.test(regno))
        return res.send("Invalid register number");

    if (!/^\S+@\S+\.\S+$/.test(email))
        return res.send("Invalid email");

    if (!/^[0-9]{10}$/.test(phone))
        return res.send("Invalid phone");

    db.query("SELECT COUNT(*) AS count FROM users", (err, result) => {
        if (result[0].count >= MAX_SEATS)
            return res.send("No seats available");

        const sql = "INSERT INTO users (username, regno, email, phone) VALUES (?, ?, ?, ?)";
        db.query(sql, [username, regno, email, phone], (err) => {
            if (err) return res.send("User already exists");
            res.send("Registration successful 🚀");
        });
    });
});

// 📊 Seats API
app.get("/seats", (req, res) => {
    db.query("SELECT COUNT(*) AS count FROM users", (err, result) => {
        res.json({ filled: result[0].count, total: MAX_SEATS });
    });
});

app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});