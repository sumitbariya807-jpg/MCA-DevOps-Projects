const express = require('express');
const cors = require('cors');
const expressWs = require('express-ws');

const { createMetricsServer } = require('./metrics/metrics');
const { createWsServer } = require('./ws/server');
const { createApiRouter } = require('./routes/api');
const { createSimEngine } = require('./sim/state');

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

const app = express();
app.use(cors());
app.use(express.json());

const wsApp = expressWs(app);

const sim = createSimEngine();

// Routes
app.use('/api', createApiRouter(sim));

// Metrics
createMetricsServer(app, sim);

// WS
createWsServer(app, wsApp.getWss(), sim);

app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Digital Disaster Recovery Simulator backend listening on port ${PORT}`);
});

