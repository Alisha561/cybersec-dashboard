const db = require('../config/db');

exports.getAllThreats = async (req, res, next) => {
  try {
    const result = await db.query('SELECT * FROM Threats ORDER BY threat_id DESC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};
