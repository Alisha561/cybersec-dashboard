exports.getDashboardStats = async (req, res) => {
  try {
    const db = require('../database/db');

    // SAFE QUERIES (no crash if tables empty/missing data)
    const [users] = await db.promise().query("SELECT COUNT(*) AS count FROM users");

    let failedLogins = 0;
    let highThreats = 0;

    // safe check for login_activity
    try {
      const [login] = await db.promise().query(
        "SELECT COUNT(*) AS count FROM login_activity WHERE status='failed'"
      );
      failedLogins = login[0].count;
    } catch (e) {
      console.log("login_activity missing");
    }

    // safe check for threat_log
    try {
      const [threat] = await db.promise().query(
        "SELECT COUNT(*) AS count FROM threat_log WHERE severity='high'"
      );
      highThreats = threat[0].count;
    } catch (e) {
      console.log("threat_log missing");
    }

    res.json({
      kpis: {
        totalEvents: users[0].count,
        activeAlerts: failedLogins,
        highRiskAlerts: highThreats
      },
      riskDistribution: [
        { name: 'Critical', value: highThreats },
        { name: 'High', value: failedLogins },
        { name: 'Medium', value: 5 },
        { name: 'Low', value: 10 }
      ],
      recentAlerts: [
        {
          alert_type: 'Login Attempt',
          risk_level: 'High',
          timestamp: new Date()
        }
      ]
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Dashboard error" });
  }
};