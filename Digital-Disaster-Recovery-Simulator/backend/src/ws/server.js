function createWsServer(app, wss, sim) {
  function broadcast(payload) {
    const msg = JSON.stringify(payload);
    for (const client of wss.clients) {
      if (client.readyState === 1) client.send(msg);
    }
  }

  // express-ws only keeps a socket open when a matching app.ws() route exists
  app.ws('/ws', (ws) => {
    // Send initial state
    ws.send(
      JSON.stringify({
        type: 'state',
        data: sim.getPublicState()
      })
    );
  });

  sim.on('event', (evt) => {
    broadcast({ type: 'event', data: evt });
    broadcast({ type: 'state', data: sim.getPublicState() });
  });
}

module.exports = { createWsServer };

