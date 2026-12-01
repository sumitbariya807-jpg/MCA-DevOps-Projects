const express = require('express');

function createApiRouter(sim) {
  const router = express.Router();

  router.get('/state', (req, res) => {
    res.json(sim.getPublicState());
  });

  router.post('/crash/server', async (req, res) => {
    const result = sim.crashServer();
    res.json(result);
  });

  router.post('/crash/database', async (req, res) => {
    const result = sim.crashDatabase();
    res.json(result);
  });

  router.post('/crash/network', async (req, res) => {
    const result = sim.crashNetwork();
    res.json(result);
  });

  router.post('/recover/reset', async (req, res) => {
    const result = sim.reset();
    res.json(result);
  });

  return router;
}

module.exports = { createApiRouter };

