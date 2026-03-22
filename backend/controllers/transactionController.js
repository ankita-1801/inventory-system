const db = require("../config/db");

exports.createTransaction = (req, res) => {
  const { Item_ID, User_ID, Quantity, Transaction_Type } = req.body;

  if (Quantity <= 0) {
    return res.status(400).json({ message: "Quantity must be positive" });
  }

  // First get current item quantity
  db.query(
    "SELECT Quantity FROM Item WHERE Item_ID = ?",
    [Item_ID],
    (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(404).json({ message: "Item not found" });
      }

      let currentQty = results[0].Quantity;
      let newQty;

      if (Transaction_Type === "IN") {
        newQty = currentQty + Quantity;
      } else if (Transaction_Type === "OUT") {
        if (Quantity > currentQty) {
          return res.status(400).json({ message: "Not enough stock" });
        }
        newQty = currentQty - Quantity;
      } else {
        return res.status(400).json({ message: "Invalid transaction type" });
      }

      // Update item quantity
      db.query(
        "UPDATE Item SET Quantity = ? WHERE Item_ID = ?",
        [newQty, Item_ID],
        (err) => {
          if (err) return res.status(500).json(err);

          // Insert transaction record
          db.query(
            "INSERT INTO Inventory_Transaction (Item_ID, User_ID, Quantity, Transaction_Type) VALUES (?, ?, ?, ?)",
            [Item_ID, User_ID, Quantity, Transaction_Type],
            (err) => {
              if (err) return res.status(500).json(err);

              res.json({ message: "Transaction successful, stock updated" });
            }
          );
        }
      );
    }
  );
};