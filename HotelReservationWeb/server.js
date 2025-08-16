const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();   // <-- You missed this line
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Connect to SQLite DB
const db = new sqlite3.Database("../HotelReservationSystem/db/hotel.db", (err) => {
  if (err) {
    console.error("❌ Database connection error:", err.message);
  } else {
    console.log("✅ Connected to SQLite database.");
  }
});

// ----------------- API Routes -----------------

// Get all rooms
app.get("/api/rooms", (req, res) => {
  db.all("SELECT * FROM rooms ORDER BY floor, room_number", [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// Book a room
app.post("/api/book/:id", (req, res) => {
  const roomId = req.params.id;
  const { name, phone, email } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ message: "Name and phone are required." });
  }

  db.serialize(() => {
    db.run("INSERT INTO customers (name, phone, email) VALUES (?, ?, ?)", 
      [name, phone, email], 
      function (err) {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        const customerId = this.lastID;

        db.run("INSERT INTO reservations (customer_id, room_id, check_in, check_out) VALUES (?, ?, date('now'), date('now','+1 day'))",
          [customerId, roomId],
          function (err2) {
            if (err2) {
              return res.status(500).json({ error: err2.message });
            }

            db.run("UPDATE rooms SET status = 'booked' WHERE id = ?", [roomId], function (err3) {
              if (err3) {
                return res.status(500).json({ error: err3.message });
              }
              res.json({ message: "Room booked successfully!" });
            });
          }
        );
      }
    );
  });
});

// ----------------- Start Server -----------------
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
