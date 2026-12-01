const client = require('prom-client');

function createMetricsServer(app, sim) {
  const httpRequestTotal = new client.Counter({
    name: 'dr_http_request_total',
    help: 'HTTP requests to backend',
    labelNames: ['method', 'route', 'status_code']
  });

  const healthGauge = new client.Gauge({
    name: 'dr_component_health',
    help: 'Component health (1=healthy,0=unhealthy)',
    labelNames: ['component']
  });

  const incidentCounter = new client.Counter({
    name: 'dr_incidents_total',
    help: 'Total incidents triggered',
    labelNames: ['kind', 'result']
  });

  const recoveryDuration = new client.Histogram({
    name: 'dr_recovery_duration_seconds',
    help: 'Recovery duration in seconds',
    buckets: [1, 2.5, 5, 10, 20, 40, 60]
  });

  const collectDefaultMetrics = client.collectDefaultMetrics;
  collectDefaultMetrics();

  // Patch express response metrics (simple)
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      httpRequestTotal.inc({
        method: req.method,
        route: req.route && req.route.path ? req.route.path : req.path,
        status_code: String(res.statusCode)
      });
    });
    next();
  });

  app.get('/metrics', async (req, res) => {
    // Update component health gauges from sim state
    const s = sim.getPublicState();
    const mapping = [
      ['primary', s.primary],
      ['backup', s.backup],
      ['database', s.database],
      ['network', s.network]
    ];

    for (const [name, comp] of mapping) {
      healthGauge.set({ component: name }, comp.healthy ? 1 : 0);
    }

    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  });

  // Bind sim events
  sim.on('incident', ({ kind, result, durationSeconds }) => {
    incidentCounter.inc({ kind, result });
    if (typeof durationSeconds === 'number') {
      recoveryDuration.observe(durationSeconds);
    }
  });

  // expose for debugging
  return { httpRequestTotal, healthGauge, incidentCounter, recoveryDuration };
}

module.exports = { createMetricsServer };

