const db = require('../config/db');

exports.getAllVulnerabilities = async (req, res, next) => {
  try {
    const result = await db.query('SELECT * FROM Vulnerabilities ORDER BY vuln_id DESC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};
