const { EventEmitter } = require('events');

function createSimEngine() {
  const emitter = new EventEmitter();

  const state = {
    primary: { up: true, healthy: true },
    backup: { up: true, healthy: true },
    database: { up: true, healthy: true },
    network: { up: true, healthy: true },
    role: 'PRIMARY',
    timeline: [],
    logs: []
  };

  function nowIso() {
    return new Date().toISOString();
  }

  function pushIncident({ kind, action, result, startedAt, endedAt, durationSeconds, details }) {
    const incident = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      kind,
      action,
      result,
      startedAt,
      endedAt,
      durationSeconds,
      details: details || {}
    };
    state.timeline.unshift(incident);
    // Limit size
    state.timeline = state.timeline.slice(0, 100);
    emitter.emit('incident', {
      kind,
      result,
      durationSeconds
    });
    emitter.emit('event', { type: 'incident', incident });
  }

  function pushLog(level, message, meta) {
    state.logs.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ts: nowIso(),
      level,
      message,
      meta: meta || {}
    });
    state.logs = state.logs.slice(0, 200);
    emitter.emit('event', { type: 'log', level, message });
  }

  function getPublicState() {
    return {
      primary: { ...state.primary },
      backup: { ...state.backup },
      database: { ...state.database },
      network: { ...state.network },
      role: state.role,
      timeline: state.timeline,
      logs: state.logs
    };
  }

  function setHealthyFromUp(component) {
    const ref = state[component];
    if (!ref) return;
    ref.healthy = !!ref.up;
  }

  function simulateRecovery(kind, applyFailure, applyRecovery, durationMs) {
    const startedAt = nowIso();
    applyFailure();
    pushLog('WARN', `[CRASH] ${kind} crashed`, { kind });
    emitter.emit('event', { type: 'state-change', kind });

    return new Promise((resolve) => {
      setTimeout(() => {
        applyRecovery();
        const endedAt = nowIso();
        const durationSeconds = Math.round((durationMs / 1000) * 100) / 100;
        pushLog('INFO', `[RECOVERY] ${kind} recovered`, { kind, durationSeconds });

        pushIncident({
          kind,
          action: `crash_${kind}`,
          result: 'success',
          startedAt,
          endedAt,
          durationSeconds,
          details: {}
        });

        resolve({ ok: true });
      }, durationMs);
    });
  }

  function crashServer() {
    const startedAt = nowIso();

    // Failover logic: If primary crashes -> backup takes role.
    if (state.primary.up) {
      // Simulate failure of primary
      return simulateRecovery(
        'server',
        () => {
          state.primary.up = false;
          setHealthyFromUp('primary');
          state.role = 'BACKUP';
          pushLog('ERROR', 'Primary server is down. Switching role to Backup.', { role: state.role });
        },
        () => {
          state.primary.up = true;
          setHealthyFromUp('primary');
          state.role = 'PRIMARY';
          pushLog('INFO', 'Primary server is back. Switching role to Primary.', { role: state.role });
        },
        5000
      );
    }

    // If primary already down, crash again just produces an incident record.
    pushLog('WARN', 'Primary server crash requested but it is already down.', { startedAt });
    return Promise.resolve({ ok: true });
  }

  function crashDatabase() {
    return simulateRecovery(
      'database',
      () => {
        state.database.up = false;
        setHealthyFromUp('database');
        pushLog('ERROR', 'Database is down. Writes may be unavailable.', { role: state.role });
      },
      () => {
        state.database.up = true;
        setHealthyFromUp('database');
        pushLog('INFO', 'Database recovered. Replaying queued operations (simulated).', {});
      },
      7000
    );
  }

  function crashNetwork() {
    return simulateRecovery(
      'network',
      () => {
        state.network.up = false;
        setHealthyFromUp('network');
        pushLog('ERROR', 'Network connectivity lost. Services become partially unreachable.', {});
      },
      () => {
        state.network.up = true;
        setHealthyFromUp('network');
        pushLog('INFO', 'Network restored. Sync completed (simulated).', {});
      },
      6000
    );
  }

  function reset() {
    state.primary = { up: true, healthy: true };
    state.backup = { up: true, healthy: true };
    state.database = { up: true, healthy: true };
    state.network = { up: true, healthy: true };
    state.role = 'PRIMARY';
    state.timeline = [];
    state.logs = [];
    emitter.emit('event', { type: 'reset' });
    pushLog('INFO', 'Simulation reset to healthy baseline.', {});
    return { ok: true };
  }

  // Ensure a starting log
  pushLog('INFO', 'Simulator initialized. Components are healthy.', {});

  return {
    on: emitter.on.bind(emitter),
    getPublicState,
    crashServer,
    crashDatabase,
    crashNetwork,
    reset
  };
}

module.exports = { createSimEngine };

