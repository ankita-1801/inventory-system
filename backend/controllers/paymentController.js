const db = require("../config/db");

exports.getAllPayments = (req, res) => {
  db.query("SELECT * FROM Payment", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.createPayment = (req, res) => {
  const { supplier_id, amount } = req.body;

  db.query(
    "INSERT INTO Payment (supplier_id, amount) VALUES (?, ?)",
    [supplier_id, amount],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Payment recorded" });
    }
  );
};