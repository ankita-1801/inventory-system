const db = require("../config/db");

// GET all suppliers
exports.getAllSuppliers = (req, res) => {
  db.query("SELECT * FROM Supplier", (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error fetching suppliers" });
    }
    res.status(200).json(results);
  });
};

// GET supplier by ID
exports.getSupplierById = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM Supplier WHERE supplier_id = ?", [id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error fetching supplier" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.status(200).json(results[0]);
  });
};

// CREATE supplier
exports.createSupplier = (req, res) => {
  const { supplier_name, contact_number, email, address } = req.body;

  if (!supplier_name || !contact_number) {
    return res.status(400).json({ message: "Name and contact number are required" });
  }

  const query = `
    INSERT INTO Supplier (supplier_name, contact_number, email, address)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    query,
    [supplier_name, contact_number, email, address],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error creating supplier" });
      }

      res.status(201).json({
        message: "Supplier created successfully",
        supplier_id: result.insertId
      });
    }
  );
};

// UPDATE supplier
exports.updateSupplier = (req, res) => {
  const { id } = req.params;
  const { supplier_name, contact_number, email, address } = req.body;

  const query = `
    UPDATE Supplier
    SET supplier_name = ?, contact_number = ?, email = ?, address = ?
    WHERE supplier_id = ?
  `;

  db.query(
    query,
    [supplier_name, contact_number, email, address, id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error updating supplier" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Supplier not found" });
      }

      res.status(200).json({ message: "Supplier updated successfully" });
    }
  );
};

// DELETE supplier
exports.deleteSupplier = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM Supplier WHERE supplier_id = ?", [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error deleting supplier" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.status(200).json({ message: "Supplier deleted successfully" });
  });
};