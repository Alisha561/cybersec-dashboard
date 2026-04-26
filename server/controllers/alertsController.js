const db = require('../config/db');

exports.getAllAlerts = async (req, res, next) => {
  try {
    const result = await db.query('SELECT a.*, e.timestamp, e.source FROM Alerts a JOIN Events e ON a.event_id = e.event_id ORDER BY e.timestamp DESC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};
