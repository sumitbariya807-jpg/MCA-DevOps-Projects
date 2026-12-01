/**
 * Chaos Engineering and Self-Healing System
 * ----------------------------------------------
 * Simple Express app that:
 *  - serves a homepage message
 *  - exposes /metrics for Prometheus monitoring
 */

const express = require('express');
const client = require('prom-client');

const app = express();

// Basic app config
const PORT = process.env.PORT || 3000;

// Prometheus metrics
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

// Track number of requests
const httpRequestCount = new client.Counter({
  name: 'http_request_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
});

// Track app uptime
const uptimeSeconds = new client.Gauge({
  name: 'app_uptime_seconds',
  help: 'Application uptime in seconds',
});

setInterval(() => {
  uptimeSeconds.set(process.uptime());
}, 1000);

// Middleware to record status codes
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    httpRequestCount.inc({
      method: req.method,
      route: req.route ? req.route.path : req.path,
      status_code: String(res.statusCode),
    });
    const durationMs = Date.now() - start;
    // duration is not required in requirements, so we keep it minimal.
  });
  next();
});

app.get('/', (req, res) => {
  res.status(200).send('Chaos Engineering Project Running Successfully');
});

app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  } catch (err) {
    res.status(500).send(err.toString());
  }
});

app.listen(PORT, () => {
  console.log(`Express app listening on port ${PORT}`);
});

