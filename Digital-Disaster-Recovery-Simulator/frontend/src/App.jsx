import React, { useEffect, useMemo, useRef, useState } from 'react';

const backendHttp = import.meta.env.VITE_BACKEND_HTTP_URL || 'http://localhost:3001';
const backendWs = import.meta.env.VITE_BACKEND_WS_URL || 'ws://localhost:3001/ws';

function Icon({ children }) {
  return (
    <span
      style={{
        width: 36,
        height: 36,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
      }}
    >
      {children}
    </span>
  );
}

function GlassCard({ children, style, className }) {
  return (
    <div className={className} style={{ ...glassCardStyle, ...style }}>
      {children}
    </div>
  );
}

function StatusTile({
  label,
  healthy,
  icon,
  detail,
  pulse,
  color,
  onClick,
  selected
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        ...glassButtonStyle(selected),
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ opacity: 0.95 }}>
          <Icon>{icon}</Icon>
        </div>
        <div style={{ flex: 1, textAlign: 'left' }}>
          <div style={{ fontSize: 12, opacity: 0.78, letterSpacing: 0.3, fontWeight: 700 }}>
            {label}
          </div>
          <div style={{ fontSize: 18, fontWeight: 900, marginTop: 3, color: healthy ? color.ok : color.bad }}>
            {healthy ? 'HEALTHY' : 'UNHEALTHY'}
          </div>
          {detail ? (
            <div style={{ fontSize: 12, opacity: 0.8, marginTop: 6, lineHeight: 1.2 }}>
              {detail}
            </div>
          ) : null}
        </div>
      </div>

      {pulse ? <div style={pulseDotStyle(color.bad)} /> : null}

      <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginTop: 12 }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
        <span style={{ fontSize: 11, opacity: 0.75, fontWeight: 800 }}>Status</span>
        <span style={{ fontSize: 11, opacity: 0.85, fontWeight: 900 }}>
          {healthy ? 'OK' : 'ALERT'}
        </span>
      </div>
    </button>
  );
}

function MetricCard({ title, value, sub, accent, icon }) {
  return (
    <GlassCard
      className="metricCard"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))',
        border: '1px solid rgba(255,255,255,0.11)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.12)',
              background: `linear-gradient(180deg, ${accent.glow}, rgba(255,255,255,0.03))`,
              boxShadow: `0 18px 55px ${accent.shadow}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </div>
          <div>
            <div style={{ fontSize: 12, opacity: 0.8, fontWeight: 800, letterSpacing: 0.3 }}>{title}</div>
            <div style={{ fontSize: 28, fontWeight: 950, marginTop: 6, color: 'white' }}>{value}</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, opacity: 0.8, fontWeight: 800 }}>{sub}</div>
          <div style={{ marginTop: 8, height: 8, width: 120, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: accent.barWidth, background: accent.bar, borderRadius: 999, transition: 'width 700ms ease' }} />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function levelColor(level) {
  if (level === 'ERROR') return '#ff5b5b';
  if (level === 'WARN') return '#ffb74a';
  if (level === 'INFO') return '#6dffb0';
  return '#ffffff';
}

export default function App() {
  const [state, setState] = useState(null);
  const wsRef = useRef(null);

  const [logLevel, setLogLevel] = useState('ALL');
  const [logQuery, setLogQuery] = useState('');

  const derived = useMemo(() => {
    const timeline = state?.timeline || [];
    const logs = state?.logs || [];

    const incidents = timeline.length;

    // Recovery rate: how many incidents have successful recovery over total incidents.
    const successCount = timeline.filter((t) => String(t.result).toLowerCase() === 'success').length;
    const recoveryRate = incidents === 0 ? 100 : Math.round((successCount / incidents) * 100);

    // Recovery time: average duration across last 10 incidents.
    const last = timeline.slice(0, 10);
    const avgRecoveryTime = last.length
      ? Math.round((last.reduce((a, t) => a + (Number(t.durationSeconds) || 0), 0) / last.length) * 10) / 10
      : 0;

    // Uptime: approximate as healthy components percentage.
    const comps = [state?.primary, state?.backup, state?.database, state?.network];
    const healthyCount = comps.filter((c) => c && c.healthy).length;
    const uptimePct = comps.length === 0 ? 100 : Math.round((healthyCount / comps.length) * 100);

    // Selected filter affects logs display.
    const filteredLogs = logs.filter((l) => {
      const okLevel = logLevel === 'ALL' ? true : String(l.level).toUpperCase() === logLevel;
      const q = logQuery.trim().toLowerCase();
      const okQ = q.length === 0 ? true : (l.message || '').toLowerCase().includes(q) || (l.level || '').toLowerCase().includes(q);
      return okLevel && okQ;
    });

    return {
      timeline,
      logs,
      filteredLogs,
      incidents,
      recoveryRate,
      avgRecoveryTime,
      uptimePct,
    };
  }, [state, logLevel, logQuery]);

  useEffect(() => {
    fetch(`${backendHttp}/api/state`)
      .then((r) => r.json())
      .then((s) => setState(s))
      .catch(() => {});

    const ws = new WebSocket(backendWs);
    wsRef.current = ws;

    ws.onmessage = (msg) => {
      try {
        const payload = JSON.parse(msg.data);
        if (payload.type === 'state') setState(payload.data);
      } catch {}
    };

    return () => {
      try {
        ws.close();
      } catch {}
    };
  }, []);

  async function post(path) {
    const r = await fetch(`${backendHttp}${path}`, { method: 'POST' });
    return r.json();
  }

  const primaryHealthy = !!state?.primary?.healthy;
  const backupHealthy = !!state?.backup?.healthy;
  const dbHealthy = !!state?.database?.healthy;
  const netHealthy = !!state?.network?.healthy;

  const role = state?.role || 'PRIMARY';

  const anyFailure = !primaryHealthy || !dbHealthy || !netHealthy;

  const tiles = useMemo(() => {
    return [
      {
        label: 'Primary Server',
        healthy: primaryHealthy,
        icon: '🧠',
        detail: role === 'PRIMARY' ? 'ACTIVE • Serving requests' : 'STANDBY • Monitoring',
        pulse: !primaryHealthy,
        color: { ok: '#6dffb0', bad: '#ff5b5b' },
      },
      {
        label: 'Backup Server',
        healthy: backupHealthy,
        icon: '🛡️',
        detail: role === 'BACKUP' ? 'ACTIVE • Failover target' : 'STANDBY • Ready',
        pulse: role === 'BACKUP' && !backupHealthy ? true : !backupHealthy,
        color: { ok: '#6dffb0', bad: '#ff8a5b' },
      },
      {
        label: 'Database',
        healthy: dbHealthy,
        icon: '💾',
        detail: state?.database?.up ? 'UP • Writes available' : 'DOWN • Replication stalled',
        pulse: !dbHealthy,
        color: { ok: '#6dffb0', bad: '#ffb74a' },
      },
      {
        label: 'Network',
        healthy: netHealthy,
        icon: '🌐',
        detail: state?.network?.up ? 'CONNECTED • Low latency' : 'DISCONNECTED • Routing failure',
        pulse: !netHealthy,
        color: { ok: '#6dffb0', bad: '#7aa6ff' },
      },
    ];
  }, [primaryHealthy, backupHealthy, dbHealthy, netHealthy, role, state]);

  const recoveryAccent = useMemo(() => {
    const ok = derived.recoveryRate >= 95;
    const ok2 = derived.uptimePct >= 95;

    const failColor = { bar: 'linear-gradient(90deg, #ff5b5b, #ffb74a)', glow: 'rgba(255,91,91,0.35)', shadow: 'rgba(255,91,91,0.25)', barWidth: `${Math.min(derived.recoveryRate, 100)}%`, text: '#ff5b5b' };
    const okColor = { bar: 'linear-gradient(90deg, #6dffb0, #39d3ff)', glow: 'rgba(109,255,176,0.33)', shadow: 'rgba(109,255,176,0.22)', barWidth: `${Math.min(derived.recoveryRate, 100)}%`, text: '#6dffb0' };

    return {
      incidents: {
        bar: 'linear-gradient(90deg, rgba(109,255,176,1), rgba(57,211,255,1))',
        glow: 'rgba(57,211,255,0.35)',
        shadow: 'rgba(57,211,255,0.22)',
      },
      recoveryRate: ok ? okColor : failColor,
      uptime: ok2 ? okColor : failColor,
    };
  }, [derived.recoveryRate, derived.uptimePct]);

  return (
    <div style={{ minHeight: '100vh', color: 'white', fontFamily: typography.font }}>
      <style>{css}</style>

      <div className="appBg">
        <div style={{ maxWidth: 1220, margin: '0 auto', padding: '26px 16px 42px' }}>
          <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 18 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="brandMark" />
                <div>
                  <h1 style={{ margin: 0, fontSize: 22, letterSpacing: 0.2 }}>Digital Disaster Recovery Simulator</h1>
                  <div style={{ opacity: 0.78, marginTop: 4, fontSize: 13 }}>
                    Enterprise-grade chaos testing with self-healing & observability
                  </div>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, opacity: 0.8, fontWeight: 800, letterSpacing: 0.3 }}>LIVE STATUS</div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                <span className={anyFailure ? 'dot dotFail' : 'dot dotOk'} />
                <span style={{ fontWeight: 950 }}>{anyFailure ? 'DEGRADED' : 'STABLE'}</span>
              </div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 8 }}>
                WS: <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}>{backendWs}</span>
              </div>
            </div>
          </header>

          {/* KPI Cards */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12, marginBottom: 14 }}>
            <MetricCard
              title="Incidents"
              value={derived.incidents}
              sub="Total observed"
              accent={
                derived.incidents === 0
                  ? { glow: 'rgba(57,211,255,0.35)', shadow: 'rgba(57,211,255,0.22)', bar: 'linear-gradient(90deg, rgba(57,211,255,1), rgba(109,255,176,1))', barWidth: '60%' }
                  : { glow: 'rgba(255,91,91,0.35)', shadow: 'rgba(255,91,91,0.22)', bar: 'linear-gradient(90deg, rgba(255,91,91,1), rgba(255,183,74,1))', barWidth: '88%' }
              }
              icon={<span style={{ fontSize: 18 }}>⚡</span>}
            />
            <MetricCard
              title="Recovery Rate"
              value={`${derived.recoveryRate}%`}
              sub="Successful recoveries"
              accent={{
                glow: recoveryAccent.recoveryRate.glow,
                shadow: recoveryAccent.recoveryRate.shadow,
                bar: recoveryAccent.recoveryRate.bar,
                barWidth: `${Math.min(derived.recoveryRate, 100)}%`,
              }}
              icon={<span style={{ fontSize: 18 }}>🔁</span>}
            />
            <MetricCard
              title="Recovery Time"
              value={derived.avgRecoveryTime ? `${derived.avgRecoveryTime}s` : '—'}
              sub="Avg (last 10)"
              accent={{
                glow: 'rgba(122,166,255,0.35)',
                shadow: 'rgba(122,166,255,0.22)',
                bar: 'linear-gradient(90deg, rgba(122,166,255,1), rgba(57,211,255,1))',
                barWidth: `${derived.avgRecoveryTime ? Math.max(12, Math.min(100, 100 - Math.min(30, derived.avgRecoveryTime) * 2.5)) : 45}%`,
              }}
              icon={<span style={{ fontSize: 18 }}>⏱️</span>}
            />
            <MetricCard
              title="Uptime"
              value={`${derived.uptimePct}%`}
              sub="Healthy components"
              accent={{
                glow: recoveryAccent.uptime.glow,
                shadow: recoveryAccent.uptime.shadow,
                bar: recoveryAccent.uptime.bar,
                barWidth: `${Math.min(derived.uptimePct, 100)}%`,
              }}
              icon={<span style={{ fontSize: 18 }}>✅</span>}
            />
          </section>

          {/* Modern status cards with icons */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12, marginBottom: 14 }}>
            {tiles.map((t) => (
              <StatusTile
                key={t.label}
                label={t.label}
                healthy={t.healthy}
                icon={t.icon}
                detail={t.detail}
                pulse={t.pulse}
                color={t.color}
              />
            ))}
          </section>

          {/* Disaster Control Panel */}
          <section style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginBottom: 14 }}>
            <GlassCard style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 13, opacity: 0.82, fontWeight: 900, letterSpacing: 0.35 }}>DISASTER CONTROL</div>
                  <div style={{ fontSize: 12, opacity: 0.75, marginTop: 6, lineHeight: 1.35 }}>
                    Inject failures safely. Recovery engine automatically restores state and records an incident timeline.
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  <button className="btn danger" onClick={() => post('/api/crash/server')}>
                    <span className="btnIcon">🧨</span> Crash Primary Server
                  </button>
                  <button className="btn amber" onClick={() => post('/api/crash/database')}>
                    <span className="btnIcon">💥</span> Crash Database
                  </button>
                  <button className="btn blue" onClick={() => post('/api/crash/network')}>
                    <span className="btnIcon">📡</span> Crash Network
                  </button>
                  <button className="btn success" onClick={() => post('/api/recover/reset')}>
                    <span className="btnIcon">♻️</span> Reset Simulation
                  </button>
                </div>
              </div>

              <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
                <div style={subStatStyle}>
                  <div style={subStatLabel}>Failover Logic</div>
                  <div style={subStatValue}>{role === 'PRIMARY' ? 'Primary ACTIVE (role=PRIMARY)' : 'Backup ACTIVE (role=BACKUP)'}</div>
                </div>
                <div style={subStatStyle}>
                  <div style={subStatLabel}>Recovery Engine</div>
                  <div style={subStatValue}>Auto-recover + incident logging</div>
                </div>
                <div style={subStatStyle}>
                  <div style={subStatLabel}>Observability</div>
                  <div style={subStatValue}>Prometheus metrics + Grafana dashboard</div>
                </div>
              </div>
            </GlassCard>
          </section>

          {/* Main area */}
          <section style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 12 }}>
            {/* Vertical recovery timeline */}
            <GlassCard>
              <div style={panelHeaderStyle}>
                <div>
                  <div style={panelTitle}>Recovery Timeline</div>
                  <div style={panelSubtitle}>Vertical incident history with duration & timestamps</div>
                </div>
                <div style={{ opacity: 0.78, fontSize: 12, fontWeight: 900 }}>{derived.timeline.length} events</div>
              </div>

              {derived.timeline.length === 0 ? (
                <div style={{ opacity: 0.78, padding: 12 }}>No incidents yet. Click a disaster control button.</div>
              ) : (
                <div style={{ padding: '6px 2px 2px' }}>
                  <div className="timeline">
                    {derived.timeline.map((t, idx) => (
                      <div key={t.id} className="timelineItem">
                        <div className={t.kind === 'server' ? 'timelineDot dotServer' : t.kind === 'database' ? 'timelineDot dotDb' : 'timelineDot dotNet'} />
                        <div className={idx === 0 ? 'timelineCard activePulse' : 'timelineCard'}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                            <div style={{ fontWeight: 950, letterSpacing: 0.4 }}>
                              {String(t.kind).toUpperCase()}
                            </div>
                            <div style={{ fontSize: 12, opacity: 0.8, fontWeight: 900 }}>
                              {t.result}
                            </div>
                          </div>
                          <div style={{ fontSize: 12, opacity: 0.78, marginTop: 6 }}>
                            Started: {new Date(t.startedAt).toLocaleString()}
                          </div>
                          <div style={{ fontSize: 12, opacity: 0.78, marginTop: 3 }}>
                            Ended: {new Date(t.endedAt).toLocaleString()}
                          </div>
                          <div style={{ fontSize: 12, opacity: 0.9, marginTop: 10 }}>
                            Duration: <span style={{ fontWeight: 950 }}>{t.durationSeconds}s</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </GlassCard>

            {/* Filterable activity logs */}
            <GlassCard>
              <div style={panelHeaderStyle}>
                <div>
                  <div style={panelTitle}>Activity Logs</div>
                  <div style={panelSubtitle}>Filter by level and search messages</div>
                </div>
                <div style={{ opacity: 0.78, fontSize: 12, fontWeight: 900 }}>{derived.filteredLogs.length} shown</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
                <select className="select" value={logLevel} onChange={(e) => setLogLevel(e.target.value)}>
                  <option value="ALL">All Levels</option>
                  <option value="INFO">INFO</option>
                  <option value="WARN">WARN</option>
                  <option value="ERROR">ERROR</option>
                </select>
                <input
                  className="input"
                  value={logQuery}
                  placeholder="Search logs..."
                  onChange={(e) => setLogQuery(e.target.value)}
                />
              </div>

              <div style={{ height: 520, overflow: 'auto', paddingRight: 6, marginTop: 12 }}>
                {derived.filteredLogs.length === 0 ? (
                  <div style={{ opacity: 0.78, padding: 12 }}>No logs match your filters.</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 12 }}>
                    {derived.filteredLogs.map((l) => (
                      <div
                        key={l.id}
                        className={l.level === 'ERROR' ? 'logRow logError bounceIn' : l.level === 'WARN' ? 'logRow logWarn bounceIn' : 'logRow logInfo'}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                          <div style={{ fontWeight: 950, color: levelColor(l.level) }}>{String(l.level).toUpperCase()}</div>
                          <div style={{ opacity: 0.72, fontSize: 12 }}>{new Date(l.ts).toLocaleTimeString()}</div>
                        </div>
                        <div style={{ marginTop: 6, fontSize: 13, lineHeight: 1.35, opacity: 0.95 }}>{l.message}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </GlassCard>
          </section>

          <footer style={{ marginTop: 14, opacity: 0.7, fontSize: 12 }}>
            Disaster Recovery UI upgrade: glassmorphism, icons, enterprise KPI cards, and filterable activity.
          </footer>
        </div>
      </div>
    </div>
  );
}

const glassCardStyle = {
  borderRadius: 18,
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.05)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  boxShadow: '0 18px 60px rgba(0,0,0,0.40)',
  overflow: 'hidden',
};

const typography = {
  font: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
};

const panelHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: 12,
  padding: 2,
};

const panelTitle = {
  fontWeight: 950,
  fontSize: 14,
  letterSpacing: 0.3,
};

const panelSubtitle = {
  marginTop: 6,
  fontSize: 12,
  opacity: 0.78,
  lineHeight: 1.35,
};

const subStatStyle = {
  borderRadius: 16,
  padding: 12,
  border: '1px solid rgba(255,255,255,0.10)',
  background: 'rgba(0,0,0,0.12)',
};

const subStatLabel = {
  fontSize: 11,
  opacity: 0.78,
  fontWeight: 900,
  letterSpacing: 0.3,
};

const subStatValue = {
  marginTop: 6,
  fontSize: 13,
  fontWeight: 950,
  opacity: 0.96,
};

const glassButtonStyle = (selected) => ({
  ...glassCardStyle,
  textAlign: 'left',
  padding: 14,
  borderRadius: 18,
  border: selected
    ? '1px solid rgba(122,166,255,0.45)'
    : '1px solid rgba(255,255,255,0.12)',
  background: selected
    ? 'rgba(122,166,255,0.10)'
    : 'rgba(255,255,255,0.05)',
  transition: 'transform 180ms ease, border-color 240ms ease, background 240ms ease',
});

const pulseDotStyle = (color) => ({
  position: 'absolute',
  top: 14,
  right: 14,
  width: 10,
  height: 10,
  borderRadius: 999,
  background: color,
  boxShadow: `0 0 0 0 ${color}`,
  animation: 'pulseDot 1.3s ease-in-out infinite',
});

const css = `
  :root{ color-scheme: dark; }
  .appBg{
    background:
      radial-gradient(900px circle at 0% 0%, rgba(57,211,255,0.18), transparent 40%),
      radial-gradient(700px circle at 95% 0%, rgba(122,166,255,0.18), transparent 45%),
      radial-gradient(700px circle at 20% 95%, rgba(109,255,176,0.10), transparent 40%),
      linear-gradient(180deg, #070c17 0%, #0b1220 70%, #060912 100%);
    min-height: 100vh;
  }

  .brandMark{
    width: 14px;
    height: 14px;
    border-radius: 4px;
    background: linear-gradient(180deg, rgba(57,211,255,1), rgba(109,255,176,1));
    box-shadow: 0 20px 60px rgba(57,211,255,0.25);
  }

  .dot{ width: 10px; height: 10px; border-radius: 999px; display:inline-block; }
  .dotOk{ background: #6dffb0; box-shadow: 0 0 0 0 rgba(109,255,176,0.35); animation: dotGlow 1.5s ease-in-out infinite; }
  .dotFail{ background: #ff5b5b; box-shadow: 0 0 0 0 rgba(255,91,91,0.35); animation: dotGlowFail 1.5s ease-in-out infinite; }

  .metricCard{ animation: floatIn 600ms ease both; }

  @keyframes floatIn{ from{ transform: translateY(10px); opacity: 0.0; } to{ transform: translateY(0); opacity: 1; } }

  @keyframes dotGlow{ 0%{ transform: scale(1); box-shadow: 0 0 0 0 rgba(109,255,176,0.35);} 70%{ transform: scale(1.05); box-shadow: 0 0 0 14px rgba(109,255,176,0.00);} 100%{ transform: scale(1); } }
  @keyframes dotGlowFail{ 0%{ transform: scale(1); box-shadow: 0 0 0 0 rgba(255,91,91,0.35);} 70%{ transform: scale(1.05); box-shadow: 0 0 0 14px rgba(255,91,91,0.00);} 100%{ transform: scale(1); } }

  @keyframes pulseDot{ 0%{ transform: scale(1); opacity: 0.95; box-shadow: 0 0 0 0 rgba(255,91,91,0.45);} 65%{ transform: scale(1.15); opacity: 1; box-shadow: 0 0 0 16px rgba(255,91,91,0); } 100%{ transform: scale(1); opacity: 0.95; } }

  .btn{
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 14px;
    padding: 12px 14px;
    font-weight: 950;
    color: #071018;
    cursor: pointer;
    transition: transform 160ms ease, filter 180ms ease, background 180ms ease;
    box-shadow: 0 18px 55px rgba(0,0,0,0.28);
    display:flex;
    align-items:center;
    gap: 10px;
  }
  .btn:hover{ transform: translateY(-1px); filter: brightness(1.03); }
  .btn:active{ transform: translateY(0px); filter: brightness(0.99); }
  .btnIcon{ display:inline-flex; width: 22px; justify-content:center; }

  .btn.danger{ background: linear-gradient(180deg, rgba(255,91,91,1), rgba(255,183,74,0.85)); }
  .btn.amber{ background: linear-gradient(180deg, rgba(255,183,74,1), rgba(122,166,255,0.85)); }
  .btn.blue{ background: linear-gradient(180deg, rgba(122,166,255,1), rgba(57,211,255,0.85)); }
  .btn.success{ background: linear-gradient(180deg, rgba(109,255,176,1), rgba(57,211,255,0.85)); }

  .select, .input{
    width: 100%;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.12);
    background: rgba(0,0,0,0.18);
    color: white;
    padding: 12px 12px;
    font-weight: 800;
    outline: none;
    transition: border-color 200ms ease, background 200ms ease;
  }
  .select:focus, .input:focus{ border-color: rgba(122,166,255,0.45); background: rgba(0,0,0,0.26); }

  .timeline{ position: relative; padding-left: 18px; padding-right: 6px; }
  .timeline:before{
    content: '';
    position: absolute;
    left: 5px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, rgba(57,211,255,0.45), rgba(255,255,255,0.06));
  }

  .timelineItem{ position: relative; display:flex; gap: 12px; margin: 10px 0; }
  .timelineDot{ width: 12px; height: 12px; border-radius: 999px; background: rgba(57,211,255,1); margin-top: 10px; z-index: 2; box-shadow: 0 0 0 8px rgba(57,211,255,0.10); }
  .dotServer{ background: rgba(255,91,91,1); box-shadow: 0 0 0 8px rgba(255,91,91,0.12); }
  .dotDb{ background: rgba(255,183,74,1); box-shadow: 0 0 0 8px rgba(255,183,74,0.12); }
  .dotNet{ background: rgba(122,166,255,1); box-shadow: 0 0 0 8px rgba(122,166,255,0.12); }

  .timelineCard{
    flex:1;
    margin-left: 14px;
    border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(0,0,0,0.18);
    padding: 12px;
    animation: slideIn 400ms ease both;
  }

  .timelineCard.activePulse{ border-color: rgba(109,255,176,0.30); box-shadow: 0 22px 70px rgba(109,255,176,0.12); }
  @keyframes slideIn{ from{ transform: translateY(6px); opacity: 0.0; } to{ transform: translateY(0); opacity: 1; } }

  .logRow{
    border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(0,0,0,0.18);
    padding: 12px;
    animation: fadeIn 220ms ease both;
  }
  .logError{ border-color: rgba(255,91,91,0.28); }
  .logWarn{ border-color: rgba(255,183,74,0.25); }
  .logInfo{ border-color: rgba(109,255,176,0.18); }

  .bounceIn{ animation: bounceIn 320ms ease both; }
  @keyframes bounceIn{ from{ transform: translateY(6px); opacity: 0; } 70%{ transform: translateY(-1px); opacity: 1; } to{ transform: translateY(0); opacity: 1; } }
  @keyframes fadeIn{ from{ opacity: 0; } to{ opacity: 1; } }

  @media (max-width: 1060px){
    section{ gap: 10px !important; }
    .metricWrap{ grid-template-columns: 1fr 1fr !important; }
    header{ align-items: flex-start; }
    section{ grid-template-columns: 1fr !important; }
  }
  @media (max-width: 980px){
    .timeline{ padding-left: 16px; }
  }

  @media (max-width: 980px){
    .grid4{ grid-template-columns: 1fr 1fr !important; }
  }

  @media (max-width: 980px){
    .mainCols{ grid-template-columns: 1fr !important; }
    .statusGrid{ grid-template-columns: 1fr 1fr !important; }
  }
`;


