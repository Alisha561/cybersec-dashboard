const db = require('../config/db');

exports.getAllEvents = async (req, res, next) => {
  try {
    const result = await db.query('SELECT * FROM Events ORDER BY timestamp DESC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

exports.createEvent = async (req, res, next) => {
  try {
    const { source, type, severity, description } = req.body;
    const result = await db.query(
      'INSERT INTO Events (source, type, severity, description) VALUES ($1, $2, $3, $4) RETURNING *',
      [source, type, severity, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};
