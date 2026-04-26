const db = require('../config/db');

exports.getAllActions = async (req, res, next) => {
  try {
    const result = await db.query('SELECT * FROM Mitigation_Actions ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};
