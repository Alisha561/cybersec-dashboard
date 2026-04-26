require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const eventsRoutes = require('./routes/events');
const alertsRoutes = require('./routes/alerts');
const vulnerabilitiesRoutes = require('./routes/vulnerabilities');
const threatsRoutes = require('./routes/threats');
const actionsRoutes = require('./routes/actions');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/events', eventsRoutes);
app.use('/alerts', alertsRoutes);
app.use('/vulnerabilities', vulnerabilitiesRoutes);
app.use('/threats', threatsRoutes);
app.use('/actions', actionsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});