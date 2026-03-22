const jwt = require("jsonwebtoken");

exports.loginUser = (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM User WHERE User_Name = ?", [username], (err, results) => {
    if (err) return res.status(500).json(err);
    if (!results.length || results[0].Password !== password)
      return res.status(401).json({ message: "Invalid credentials" });

    // Create JWT token
    const token = jwt.sign(
      { userId: results[0].User_ID, username: results[0].User_Name },
      "your_secret_key",
      { expiresIn: "2h" } // token valid for 2 hours
    );

    res.json({ message: "Login successful", token });
  });
};
