const db = require("../config/db");

exports.getAllItems = (req, res) => {
  db.query("SELECT * FROM Item", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.createItem = (req, res) => {
  const { Item_Name, Category, Price, Quantity, Supplier_ID } = req.body;

  db.query(
    "INSERT INTO Item (Item_Name, Category, Price, Quantity, Supplier_ID) VALUES (?, ?, ?, ?, ?)",
    [Item_Name, Category, Price, Quantity, Supplier_ID],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Item added successfully" });
    }
  );
};

exports.updateItem = (req, res) => {
  const { id } = req.params;
  const { Item_Name, Category, Price, Quantity, Supplier_ID } = req.body;

  db.query(
    "UPDATE Item SET Item_Name=?, Category=?, Price=?, Quantity=?, Supplier_ID=? WHERE Item_ID=?",
    [Item_Name, Category, Price, Quantity, Supplier_ID, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Item updated successfully" });
    }
  );
};

exports.deleteItem = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM Item WHERE item_id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Item deleted" });
  });
};

exports.getLowStockItems = (req, res) => {
  db.query(
    "SELECT * FROM Item WHERE Quantity < 10",
    (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.json({ message: "No low stock items" });
      }

      res.json(results);
    }
  );
};