import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ACCENTS, COLORS, FONT_MONO, FONT_SANS } from '../theme';
import type { ShowcaseProject } from '../data';

interface MockScreenProps {
  projectId: ShowcaseProject['id'];
  compact?: boolean;
}

const Badge: React.FC<{ children: React.ReactNode; color?: string; bg?: string }> = ({
  children,
  color = '#c6ff45',
  bg = 'rgba(198,255,69,0.14)',
}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color,
      background: bg,
      border: `1px solid ${color}40`,
    }}
  >
    {children}
  </span>
);

const DechyMock: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const skus = Math.round(interpolate(frame, [0, 45], [980, 1248], { extrapolateRight: 'clamp' }));
  const ventas = Math.round(interpolate(frame, [0, 45], [14200, 28640], { extrapolateRight: 'clamp' }));
  const alertsResolved = Math.round(interpolate(frame, [10, 60], [64, 98], { extrapolateRight: 'clamp' }));
  const restockProgress = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14 } });

  const bars = [48, 62, 55, 79, 71, 92, 86];
  const rows = [
    { sku: 'POL-402', item: 'Polo Algodón Pima M', stock: restockProgress > 0.6 ? 68 : 8, status: restockProgress > 0.6 ? 'Repuesto' : 'Stock bajo' },
    { sku: 'JOG-118', item: 'Jogger French Terry L', stock: 142, status: 'Óptimo' },
    { sku: 'CAS-205', item: 'Casaca Urbana Negra', stock: 54, status: 'Óptimo' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 12 : 16, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: COLORS.dim, fontWeight: 700, letterSpacing: '0.1em' }}>
            DECHY · PANEL OPERATIVO
          </div>
          <div style={{ fontSize: compact ? 18 : 22, fontWeight: 700, color: '#fff', marginTop: 2 }}>
            Control de Inventario y Rotación
          </div>
        </div>
        <Badge>Datos demo · Mock</Badge>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { label: 'SKUs activos', val: skus.toLocaleString('en-US'), delta: '+12% mes' },
          { label: 'Despacho semanal', val: `S/ ${ventas.toLocaleString('en-US')}`, delta: '+24% vs ant.' },
          { label: 'Órdenes a tiempo', val: `${alertsResolved}%`, delta: 'SLA operativo' },
        ].map((kpi, i) => (
          <div
            key={kpi.label}
            style={{
              background: '#141a15',
              border: `1px solid ${i === 0 ? ACCENTS.lime.border : COLORS.border}`,
              borderRadius: 14,
              padding: compact ? '10px 12px' : '14px 16px',
            }}
          >
            <div style={{ fontSize: 11, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {kpi.label}
            </div>
            <div style={{ fontSize: compact ? 22 : 28, fontWeight: 800, color: '#fff', marginTop: 4 }}>
              {kpi.val}
            </div>
            <div style={{ fontSize: 12, color: ACCENTS.lime.main, marginTop: 2, fontWeight: 600 }}>
              {kpi.delta}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.25fr 0.75fr', gap: 12, flex: 1 }}>
        <div
          style={{
            background: '#121713',
            border: `1px solid ${COLORS.border}`,
            borderRadius: 14,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: COLORS.muted }}>
            <span>Movimientos prioritarios</span>
            <span style={{ color: ACCENTS.lime.main }}>Sincronizado</span>
          </div>
          {rows.map((row, idx) => {
            const isHighlighted = idx === 0 && restockProgress > 0.2;
            const isWarning = row.status === 'Stock bajo';
            return (
              <div
                key={row.sku}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 12px',
                  borderRadius: 10,
                  background: isHighlighted ? 'rgba(198,255,69,0.10)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isHighlighted ? ACCENTS.lime.border : 'rgba(255,255,255,0.06)'}`,
                }}
              >
                <div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: ACCENTS.lime.main, marginRight: 8 }}>
                    {row.sku}
                  </span>
                  <span style={{ fontSize: 13, color: '#fff', fontWeight: 600 }}>{row.item}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#fff' }}>{row.stock} u.</span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: 999,
                      color: isWarning ? '#fb923c' : '#c6ff45',
                      background: isWarning ? 'rgba(251,146,60,0.16)' : 'rgba(198,255,69,0.14)',
                    }}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            );
          })}
          {restockProgress > 0.5 && (
            <div
              style={{
                marginTop: 'auto',
                padding: '8px 12px',
                borderRadius: 10,
                background: ACCENTS.lime.main,
                color: '#09100a',
                fontSize: 12,
                fontWeight: 800,
                opacity: interpolate(restockProgress, [0.5, 1], [0, 1]),
              }}
            >
              ✓ Reposición automática +60 u. aprobada para POL-402
            </div>
          )}
        </div>

        {!compact && (
          <div
            style={{
              background: '#121713',
              border: `1px solid ${COLORS.border}`,
              borderRadius: 14,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ fontSize: 12, color: COLORS.muted }}>Rotación 7 días</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 130, paddingTop: 12 }}>
              {bars.map((val, i) => {
                const h = spring({ frame: Math.max(0, frame - i * 4), fps, config: { damping: 13 } }) * val;
                return (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                    <div
                      style={{
                        width: '100%',
                        height: `${h}%`,
                        borderRadius: '6px 6px 2px 2px',
                        background: i === 5 ? ACCENTS.lime.main : 'rgba(198,255,69,0.34)',
                      }}
                    />
                    <span style={{ fontSize: 10, color: COLORS.dim }}>D{i + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const EnterpriseChatMock: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const messages = [
    { user: 'Ana · Auditoría', role: 'JWT · Auditor', text: '¿Quedó validado el cierre de inventario Q4?', time: '10:41', mine: false, start: 6 },
    { user: 'Jeysson · Frontend Lead', role: 'Admin', text: 'Sí, sincronizado por SignalR y validado en SQL Server.', time: '10:42', mine: true, start: 26 },
    { user: 'Carlos · Operaciones', role: 'Operaciones', text: 'Confirmado: 0 incidencias en planta norte. Adjunto reporte.', time: '10:42', mine: false, start: 52 },
  ];

  const showTyping = frame >= 36 && frame < 52;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: 99, background: '#38bdf8', boxShadow: '0 0 12px #38bdf8' }} />
          <span style={{ fontSize: compact ? 16 : 20, fontWeight: 700, color: '#fff' }}>
            SICOM · #operaciones-planta
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Badge color="#38bdf8" bg="rgba(56,189,248,0.14)">SignalR · 18ms</Badge>
          <Badge>Datos demo</Badge>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '0.36fr 0.64fr', gap: 12, flex: 1 }}>
        {!compact && (
          <div
            style={{
              background: '#111618',
              border: `1px solid ${COLORS.border}`,
              borderRadius: 14,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ fontSize: 11, color: COLORS.dim, fontWeight: 700, letterSpacing: '0.1em' }}>
              CANALES · RBAC
            </div>
            {[
              { name: '# operaciones-planta', active: true, badge: '3' },
              { name: '# auditoria-interna', active: false, badge: '' },
              { name: '# despliegues-api', active: false, badge: '1' },
              { name: '# soporte-ti', active: false, badge: '' },
            ].map((ch) => (
              <div
                key={ch.name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  borderRadius: 9,
                  background: ch.active ? 'rgba(56,189,248,0.18)' : 'transparent',
                  border: `1px solid ${ch.active ? 'rgba(56,189,248,0.4)' : 'transparent'}`,
                  fontSize: 13,
                  color: ch.active ? '#fff' : COLORS.muted,
                  fontWeight: ch.active ? 700 : 500,
                }}
              >
                <span>{ch.name}</span>
                {ch.badge && (
                  <span style={{ background: '#38bdf8', color: '#06131c', borderRadius: 99, padding: '1px 7px', fontSize: 11, fontWeight: 800 }}>
                    {ch.badge}
                  </span>
                )}
              </div>
            ))}
            <div style={{ marginTop: 'auto', padding: 10, borderRadius: 10, background: 'rgba(255,255,255,0.03)', fontSize: 11, color: COLORS.muted }}>
              <div style={{ color: '#38bdf8', fontWeight: 700 }}>Angular + RxJS</div>
              <div>Conexión WSS persistente</div>
            </div>
          </div>
        )}

        <div
          style={{
            background: '#111618',
            border: `1px solid ${COLORS.border}`,
            borderRadius: 14,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          {messages.map((m) => {
            const p = spring({ frame: Math.max(0, frame - m.start), fps, config: { damping: 14 } });
            if (frame < m.start) return null;
            return (
              <div
                key={m.text}
                style={{
                  alignSelf: m.mine ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                  opacity: p,
                  background: m.mine ? 'rgba(56,189,248,0.18)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${m.mine ? 'rgba(56,189,248,0.45)' : 'rgba(255,255,255,0.09)'}`,
                  borderRadius: 14,
                  padding: '10px 14px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 11, marginBottom: 4 }}>
                  <span style={{ color: m.mine ? '#38bdf8' : '#c6ff45', fontWeight: 700 }}>{m.user}</span>
                  <span style={{ color: COLORS.dim }}>{m.time}</span>
                </div>
                <div style={{ fontSize: compact ? 13 : 14, color: '#fff', lineHeight: 1.4 }}>{m.text}</div>
              </div>
            );
          })}

          {showTyping && (
            <div style={{ fontSize: 12, color: '#38bdf8', fontStyle: 'italic', marginTop: 2 }}>
              Carlos · Operaciones está escribiendo...
            </div>
          )}

          <div
            style={{
              marginTop: 'auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '9px 12px',
              borderRadius: 10,
              background: 'rgba(0,0,0,0.35)',
              border: `1px solid ${COLORS.border}`,
              fontSize: 12,
              color: COLORS.dim,
            }}
          >
            <span>Escribe un mensaje cifrado en #operaciones-planta...</span>
            <span style={{ color: '#06131c', background: '#38bdf8', padding: '4px 10px', borderRadius: 7, fontWeight: 800 }}>
              Enviar
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const EtralMock: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const oee = interpolate(frame, [0, 50], [88.4, 94.2], { extrapolateRight: 'clamp' }).toFixed(1);
  const drawLen = interpolate(frame, [5, 70], [320, 0], { extrapolateRight: 'clamp' });

  const lines = [
    { name: 'Línea A · Ensamble', temp: '42°C', oee: '96%', state: 'Operativa', ok: true },
    { name: 'Línea B · Empaque', temp: '38°C', oee: '93%', state: 'Operativa', ok: true },
    { name: 'Línea C · Prensa #2', temp: '51°C', oee: '84%', state: frame > 45 ? 'Calibrada' : 'Revisión', ok: frame > 45 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: '#fb923c', fontWeight: 700, letterSpacing: '0.1em' }}>
            ETRAL · GEMELO DIGITAL & BACKOFFICE
          </div>
          <div style={{ fontSize: compact ? 18 : 22, fontWeight: 700, color: '#fff' }}>
            Telemetría de Planta y Control RBAC
          </div>
        </div>
        <Badge color="#fb923c" bg="rgba(251,146,60,0.14)">Datos demo · Mock</Badge>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.15fr 0.85fr', gap: 12, flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {lines.map((line, i) => {
            const s = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 14 } });
            return (
              <div
                key={line.name}
                style={{
                  transform: `translateX(${interpolate(s, [0, 1], [-18, 0])}px)`,
                  opacity: s,
                  background: '#161412',
                  border: `1px solid ${line.ok ? COLORS.border : 'rgba(251,146,60,0.5)'}`,
                  borderRadius: 12,
                  padding: '11px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{line.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>
                    Sensor: {line.temp} · Rendimiento {line.oee}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: 99,
                    color: line.ok ? '#c6ff45' : '#fb923c',
                    background: line.ok ? 'rgba(198,255,69,0.14)' : 'rgba(251,146,60,0.18)',
                  }}
                >
                  {line.state}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            background: '#161412',
            border: `1px solid ${COLORS.border}`,
            borderRadius: 14,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, color: COLORS.muted }}>Eficiencia global OEE</span>
            <span style={{ fontSize: 28, fontWeight: 800, color: '#fb923c' }}>{oee}%</span>
          </div>
          <svg viewBox="0 0 260 90" style={{ width: '100%', height: 90 }}>
            <defs>
              <linearGradient id="etralGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#c6ff45" />
              </linearGradient>
            </defs>
            <path
              d="M 5 72 L 42 58 L 80 62 L 118 40 L 156 44 L 195 24 L 252 16"
              fill="none"
              stroke="url(#etralGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="320"
              strokeDashoffset={drawLen}
            />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: COLORS.muted }}>
            <span>Roles: Admin ✓ · Operador ✓ · Auditor ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const NutriVisionMock: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scanY = interpolate(frame % 60, [0, 30, 60], [8, 86, 8]);
  const kcal = Math.round(interpolate(frame, [10, 50], [0, 540], { extrapolateRight: 'clamp' }));
  const macros = [
    { name: 'Proteína', val: '38 g', pct: 78, color: '#c6ff45' },
    { name: 'Carbohidratos', val: '46 g', pct: 62, color: '#38bdf8' },
    { name: 'Grasas buenas', val: '22 g', pct: 48, color: '#a78bfa' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: '#a78bfa', fontWeight: 700, letterSpacing: '0.1em' }}>
            AI NUTRIVISION · FASTAPI + GEMINI VISION
          </div>
          <div style={{ fontSize: compact ? 18 : 22, fontWeight: 700, color: '#fff' }}>
            Detección Nutricional desde Imagen
          </div>
        </div>
        <Badge color="#a78bfa" bg="rgba(167,139,250,0.16)">200 OK · Datos demo</Badge>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '0.92fr 1.08fr', gap: 14, flex: 1 }}>
        <div
          style={{
            position: 'relative',
            borderRadius: 14,
            background: 'radial-gradient(circle at 50% 45%, rgba(167,139,250,0.28), #13111c 75%)',
            border: `1px solid ${ACCENTS.violet.border}`,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${scanY}%`,
              height: 3,
              background: '#a78bfa',
              boxShadow: '0 0 18px 4px rgba(167,139,250,0.75)',
            }}
          />
          <div style={{ fontSize: 11, fontFamily: FONT_MONO, color: '#a78bfa' }}>
            POST /v1/analyze-meal
          </div>
          <div style={{ textAlign: 'center', margin: '10px 0' }}>
            <div style={{ fontSize: compact ? 15 : 18, fontWeight: 800, color: '#fff' }}>
              Bowl de Salmón, Quinua y Palta
            </div>
            <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>
              Confianza Gemini Vision: 96.4%
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', background: 'rgba(0,0,0,0.35)', padding: '8px 12px', borderRadius: 10 }}>
            <span style={{ fontSize: 12, color: COLORS.muted }}>Energía estimada</span>
            <span style={{ fontSize: 24, fontWeight: 800, color: '#c6ff45' }}>{kcal} kcal</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#14121b', border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {macros.map((m, i) => {
              const p = spring({ frame: Math.max(0, frame - 12 - i * 6), fps, config: { damping: 14 } });
              return (
                <div key={m.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                    <span style={{ color: '#fff', fontWeight: 600 }}>{m.name}</span>
                    <span style={{ fontFamily: FONT_MONO, color: m.color, fontWeight: 700 }}>{m.val}</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                    <div style={{ width: `${m.pct * p}%`, height: '100%', background: m.color, borderRadius: 99 }} />
                  </div>
                </div>
              );
            })}
          </div>

          {!compact && (
            <div
              style={{
                background: '#0d0c12',
                border: `1px solid ${COLORS.border}`,
                borderRadius: 12,
                padding: '10px 12px',
                fontFamily: FONT_MONO,
                fontSize: 11.5,
                color: '#d4d4d8',
                lineHeight: 1.5,
              }}
            >
              <span style={{ color: '#a78bfa' }}>{'{'}</span> "kcal": 540, "protein_g": 38, "items": ["salmón", "quinua", "palta"], "latency_ms": 410 <span style={{ color: '#a78bfa' }}>{'}'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EduSyncMock: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const answerText =
    'Usa Signals o RxJS combineLatest para sincronizar asistencia y entregas sin duplicar peticiones HTTP.';
  const chars = Math.floor(interpolate(frame, [18, 72], [0, answerText.length], { extrapolateRight: 'clamp' }));
  const attendance = Math.round(interpolate(frame, [0, 40], [72, 92], { extrapolateRight: 'clamp' }));
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: '#38bdf8', fontWeight: 700, letterSpacing: '0.1em' }}>
            EDUSYNC · AULA CONECTADA + GEMINI AI
          </div>
          <div style={{ fontSize: compact ? 18 : 22, fontWeight: 700, color: '#fff' }}>
            Seguimiento Académico y Tutor Inteligente
          </div>
        </div>
        <Badge color="#38bdf8" bg="rgba(56,189,248,0.14)">Datos demo · Mock</Badge>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '0.95fr 1.05fr', gap: 12, flex: 1 }}>
        <div
          style={{
            background: '#11161a',
            border: `1px solid ${COLORS.border}`,
            borderRadius: 14,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            transform: `scale(${interpolate(cardPop, [0, 1], [0.96, 1])})`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, color: COLORS.muted }}>Asistencia semanal</span>
            <span style={{ fontSize: 28, fontWeight: 800, color: '#c6ff45' }}>{attendance}%</span>
          </div>
          {[
            { title: 'Taller Arquitectura Frontend', done: '26/28 entregas' },
            { title: 'Integración API REST + Auth', done: '24/28 entregas' },
            { title: 'Evaluación UX Responsive', done: 'En curso' },
          ].map((t) => (
            <div
              key={t.title}
              style={{
                padding: '9px 11px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.035)',
                border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12.5,
              }}
            >
              <span style={{ color: '#fff', fontWeight: 600 }}>{t.title}</span>
              <span style={{ color: '#38bdf8', fontWeight: 700 }}>{t.done}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            background: '#11161a',
            border: `1px solid ${ACCENTS.blue.border}`,
            borderRadius: 14,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 800, color: '#38bdf8', letterSpacing: '0.08em' }}>
            ✦ ASISTENTE DE ESTUDIO · GEMINI AI
          </div>
          <div style={{ padding: '9px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', fontSize: 12.5, color: COLORS.muted }}>
            “¿Cómo sincronizo estado reactivo de entregas y asistencia sin llamadas duplicadas?”
          </div>
          <div
            style={{
              padding: '11px 12px',
              borderRadius: 10,
              background: 'rgba(56,189,248,0.12)',
              border: '1px solid rgba(56,189,248,0.3)',
              fontSize: 13.5,
              color: '#fff',
              lineHeight: 1.5,
              minHeight: 74,
            }}
          >
            {answerText.slice(0, chars)}
            <span style={{ color: '#c6ff45' }}>▍</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MockScreen: React.FC<MockScreenProps> = ({ projectId, compact }) => {
  return (
    <div style={{ width: '100%', height: '100%', fontFamily: FONT_SANS }}>
      {projectId === 'dechy' && <DechyMock compact={compact} />}
      {projectId === 'enterprise-chat' && <EnterpriseChatMock compact={compact} />}
      {projectId === 'etral' && <EtralMock compact={compact} />}
      {projectId === 'nutrivision' && <NutriVisionMock compact={compact} />}
      {projectId === 'edusync' && <EduSyncMock compact={compact} />}
    </div>
  );
};
