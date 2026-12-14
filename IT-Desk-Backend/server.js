
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection pool
const db = mysql.createPool({
    host: "mysql-db",
    user: "root",
    password: "process.env.DB_PASSWORD,",
    database: "it_desk_db",
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test database connection
db.getConnection((err, connection) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to IT Desk Database!");
        connection.release();
    }
});

// Home route
app.get("/", (req, res) => {
    res.send("IT Desk Help Management API is Running");
});

// Tickets API
app.get("/tickets", (req, res) => {
    db.query("SELECT * FROM tickets", (err, results) => {
        if (err) {
            console.log("Tickets query error:", err);
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

// Students API
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            console.log("Students query error:", err);
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Backend running on port 3000");
});
// Submit a new ticket
app.post("/tickets", (req, res) => {
    const { name, department, issue, priority } = req.body;

    const sql = `
        INSERT INTO tickets (name, department, issue, priority)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, department, issue, priority], (err, result) => {
        if (err) {
            console.log("Ticket submission error:", err);
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Ticket submitted successfully!",
            ticketId: result.insertId
        });
    });
});