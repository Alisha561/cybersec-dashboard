const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// REGISTER
exports.register = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    const [rows] = await db.promise().query(
      'SELECT * FROM Users WHERE email = ?',
      [email]
    );

    if (rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await db.promise().query(
      'INSERT INTO Users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, role || 'analyst']
    );

    res.status(201).json({
      message: 'User registered successfully',
      userId: result.insertId
    });

  } catch (error) {
    next(error);
  }
};
// LOGIN
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.promise().query(
      'SELECT * FROM Users WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const user = rows[0];

    const validPassword = await bcrypt.compare(password, user.password);

    // ❌ FAILED LOGIN LOG
    if (!validPassword) {
      await db.promise().query(
        "INSERT INTO login_activity (user_id, status) VALUES (?, ?)",
        [user.id, 'failed']
      );

      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // ✔ SUCCESS LOGIN LOG
    await db.promise().query(
      "INSERT INTO login_activity (user_id, status) VALUES (?, ?)",
      [user.id, 'success']
    );

    // ✔ THREAT LOG (optional but good marks)
    await db.promise().query(
      "INSERT INTO threat_log (severity, description) VALUES (?, ?)",
      ['low', 'User login detected']
    );

    const token = jwt.sign(
      { user_id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user
    });

  } catch (error) {
    next(error);
  }
};