import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  FileText,
  PackagePlus,
  Send,
  ShieldCheck,
  Sparkles,
  Utensils,
  Wifi,
} from 'lucide-react';
import type { MockDemoId } from '../data/projects';

interface InteractiveMockPreviewProps {
  demoId: MockDemoId;
  compact?: boolean;
}

const DemoBadge = ({ label = 'Demo interactivo · Datos mock' }: { label?: string }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c6ff45]/35 bg-[#c6ff45]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#c6ff45]">
    <span className="h-1.5 w-1.5 rounded-full bg-[#c6ff45]" />
    {label}
  </span>
);

const DechyInteractive: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [filter, setFilter] = useState<'all' | 'low'>('all');
  const [items, setItems] = useState([
    { sku: 'POL-402', name: 'Polo Algodón Pima M', stock: 8, min: 25 },
    { sku: 'JOG-118', name: 'Jogger French Terry L', stock: 142, min: 30 },
    { sku: 'CAS-205', name: 'Casaca Urbana Negra', stock: 12, min: 20 },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const restock = (sku: string) => {
    setItems((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, stock: item.stock + 50 } : item))
    );
    setToast(`Reposición +50 u. registrada para ${sku}`);
  };

  const visible = filter === 'all' ? items : items.filter((i) => i.stock < i.min);
  const totalUnits = items.reduce((acc, i) => acc + i.stock, 0);
  const lowCount = items.filter((i) => i.stock < i.min).length;

  return (
    <div className="flex h-full flex-col gap-3 bg-[#0e130f] p-4 text-left text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400">DECHY · Inventario</p>
          <p className="text-sm font-semibold text-white">Control de stock y reposición</p>
        </div>
        <DemoBadge />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
          <p className="text-[10px] uppercase text-zinc-400">Unidades</p>
          <p className="mt-0.5 text-lg font-bold text-[#c6ff45]">{totalUnits}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
          <p className="text-[10px] uppercase text-zinc-400">Alertas</p>
          <p className={`mt-0.5 text-lg font-bold ${lowCount > 0 ? 'text-orange-400' : 'text-[#c6ff45]'}`}>
            {lowCount}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
          <p className="text-[10px] uppercase text-zinc-400">SLA</p>
          <p className="mt-0.5 text-lg font-bold text-white">{lowCount === 0 ? '100%' : '94%'}</p>
        </div>
      </div>

      {!compact && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              filter === 'all' ? 'bg-[#c6ff45] text-[#09100a]' : 'border border-white/10 text-zinc-300'
            }`}
          >
            Todos ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('low')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              filter === 'low' ? 'bg-orange-400 text-[#1a0c04]' : 'border border-white/10 text-zinc-300'
            }`}
          >
            Stock bajo ({lowCount})
          </button>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {visible.slice(0, compact ? 2 : 3).map((item) => {
          const isLow = item.stock < item.min;
          return (
            <div
              key={item.sku}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  <span className="mr-1.5 font-mono text-[#c6ff45]">{item.sku}</span>
                  {item.name}
                </p>
                <p className="text-[11px] text-zinc-400">Stock actual: {item.stock} u.</p>
              </div>
              {isLow ? (
                <button
                  type="button"
                  onClick={() => restock(item.sku)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#c6ff45] px-2.5 py-1.5 text-[11px] font-bold text-[#09100a] transition hover:bg-white"
                >
                  <PackagePlus size={13} /> +50
                </button>
              ) : (
                <span className="rounded-full bg-[#c6ff45]/15 px-2.5 py-1 text-[10px] font-bold text-[#c6ff45]">
                  Óptimo
                </span>
              )}
            </div>
          );
        })}
      </div>

      {toast && !compact && (
        <div className="mt-auto rounded-lg border border-[#c6ff45]/35 bg-[#c6ff45]/10 px-3 py-1.5 text-xs font-medium text-[#c6ff45]">
          ✓ {toast}
        </div>
      )}
    </div>
  );
};

const EnterpriseChatInteractive: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [channel, setChannel] = useState<'operaciones' | 'auditoria'>('operaciones');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<
    Record<'operaciones' | 'auditoria', { sender: string; text: string; mine?: boolean; time: string }[]>
  >({
    operaciones: [
      { sender: 'Ana · Auditoría', text: '¿Quedó validado el despliegue Angular + SignalR?', time: '10:41' },
      { sender: 'Jeysson · Frontend', text: 'Sí, canales JWT activos y latencia en 18ms.', mine: true, time: '10:42' },
    ],
    auditoria: [
      { sender: 'Carlos · Control', text: 'Permisos RBAC verificados para los 4 roles.', time: '09:50' },
    ],
  });

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const text = draft.trim();
    setDraft('');
    setMessages((prev) => ({
      ...prev,
      [channel]: [
        ...prev[channel],
        { sender: 'Tú · Demo', text, mine: true, time: 'Ahora' },
        { sender: 'SignalR Bot · .NET', text: 'Mensaje recibido y replicado en el grupo JWT ✓', time: '18ms' },
      ],
    }));
  };

  const activeList = messages[channel];

  return (
    <div className="flex h-full flex-col gap-3 bg-[#0e1316] p-4 text-left text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Wifi size={14} className="text-sky-400" />
          <span className="text-xs font-bold text-white">SICOM · Angular + SignalR</span>
        </div>
        <DemoBadge label="18ms · Mock" />
      </div>

      <div className="flex gap-2">
        {(['operaciones', 'auditoria'] as const).map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => setChannel(ch)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              channel === ch ? 'bg-sky-400 text-[#06131c]' : 'border border-white/10 text-zinc-400 hover:text-white'
            }`}
          >
            #{ch}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-y-auto pr-1">
        {activeList.slice(compact ? -2 : -4).map((m, idx) => (
          <div
            key={`${m.sender}-${idx}`}
            className={`max-w-[88%] rounded-xl border px-3 py-2 text-xs ${
              m.mine
                ? 'self-end border-sky-400/40 bg-sky-400/15 text-white'
                : 'self-start border-white/10 bg-white/[0.04] text-zinc-200'
            }`}
          >
            <div className="mb-0.5 flex items-center justify-between gap-3 text-[10px]">
              <span className={m.mine ? 'font-bold text-sky-300' : 'font-bold text-[#c6ff45]'}>{m.sender}</span>
              <span className="text-zinc-500">{m.time}</span>
            </div>
            <p className="leading-relaxed">{m.text}</p>
          </div>
        ))}
      </div>

      {!compact && (
        <form onSubmit={sendMessage} className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Enviar mensaje demo a #${channel}...`}
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-sky-400 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-xl bg-sky-400 px-3 py-2 text-xs font-bold text-[#06131c] transition hover:bg-white"
          >
            <Send size={13} /> Enviar
          </button>
        </form>
      )}
    </div>
  );
};

const EtralInteractive: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [calibrated, setCalibrated] = useState(false);
  const [role, setRole] = useState<'Supervisor' | 'Operador' | 'Auditor'>('Supervisor');

  const lines = [
    { id: 'A', name: 'Línea A · Ensamble', oee: 96, ok: true },
    { id: 'B', name: 'Línea B · Empaque', oee: 93, ok: true },
    { id: 'C', name: 'Línea C · Prensa #2', oee: calibrated ? 94 : 82, ok: calibrated },
  ];
  const avgOee = (lines.reduce((a, b) => a + b.oee, 0) / lines.length).toFixed(1);

  return (
    <div className="flex h-full flex-col gap-3 bg-[#14110f] p-4 text-left text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity size={15} className="text-orange-400" />
          <span className="text-xs font-bold">ETRAL · Monitor Industrial</span>
        </div>
        <DemoBadge label={`OEE ${avgOee}% · Mock`} />
      </div>

      {!compact && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <ShieldCheck size={13} className="text-orange-400" />
          <span className="text-zinc-400">Rol activo:</span>
          {(['Supervisor', 'Operador', 'Auditor'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`rounded-full px-2.5 py-0.5 font-semibold transition ${
                role === r ? 'bg-orange-400 text-[#1a0c04]' : 'border border-white/10 text-zinc-400'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-2">
        {lines.slice(0, compact ? 2 : 3).map((line) => (
          <div
            key={line.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
          >
            <div>
              <p className="text-xs font-semibold text-white">{line.name}</p>
              <p className="text-[11px] text-zinc-400">Rendimiento: {line.oee}%</p>
            </div>
            {line.ok ? (
              <span className="rounded-full bg-[#c6ff45]/15 px-2.5 py-1 text-[10px] font-bold text-[#c6ff45]">
                Operativa
              </span>
            ) : (
              <button
                type="button"
                disabled={role === 'Auditor'}
                onClick={() => setCalibrated(true)}
                className="rounded-lg bg-orange-400 px-2.5 py-1 text-[11px] font-bold text-[#1a0c04] transition hover:bg-white disabled:opacity-40"
              >
                {role === 'Auditor' ? 'Solo lectura' : 'Calibrar'}
              </button>
            )}
          </div>
        ))}
      </div>

      {!compact && (
        <p className="mt-auto text-[11px] text-zinc-400">
          Permiso actual ({role}): {role === 'Auditor' ? 'Visualización y auditoría' : 'Control y calibración en planta'}.
        </p>
      )}
    </div>
  );
};

const MEALS = [
  {
    id: 'salmon',
    name: 'Bowl de Salmón y Quinua',
    kcal: 540,
    protein: 38,
    carbs: 46,
    fat: 22,
    items: ['salmón', 'quinua', 'palta'],
  },
  {
    id: 'pollo',
    name: 'Pollo a la Plancha + Camote',
    kcal: 470,
    protein: 44,
    carbs: 42,
    fat: 11,
    items: ['pechuga de pollo', 'camote', 'brócoli'],
  },
  {
    id: 'avena',
    name: 'Avena Proteica + Berries',
    kcal: 360,
    protein: 26,
    carbs: 48,
    fat: 8,
    items: ['avena', 'yogurt griego', 'arándanos'],
  },
];

const NutriVisionInteractive: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [selected, setSelected] = useState(MEALS[0]);

  return (
    <div className="flex h-full flex-col gap-3 bg-[#12101a] p-4 text-left text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-violet-400" />
          <span className="text-xs font-bold">AI NutriVision · FastAPI</span>
        </div>
        <DemoBadge label="200 OK · Mock" />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {MEALS.map((meal) => (
          <button
            key={meal.id}
            type="button"
            onClick={() => setSelected(meal)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              selected.id === meal.id
                ? 'bg-violet-400 text-[#0e0720]'
                : 'border border-white/10 text-zinc-300 hover:border-violet-400/50'
            }`}
          >
            {meal.name.split(' ')[0]} {meal.name.split(' ')[1]}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-violet-400/30 bg-violet-400/10 p-3">
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-bold text-white">{selected.name}</p>
          <p className="text-lg font-extrabold text-[#c6ff45]">{selected.kcal} kcal</p>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-lg bg-black/30 p-1.5">
            <p className="text-zinc-400">Proteína</p>
            <p className="font-mono font-bold text-[#c6ff45]">{selected.protein}g</p>
          </div>
          <div className="rounded-lg bg-black/30 p-1.5">
            <p className="text-zinc-400">Carbs</p>
            <p className="font-mono font-bold text-sky-400">{selected.carbs}g</p>
          </div>
          <div className="rounded-lg bg-black/30 p-1.5">
            <p className="text-zinc-400">Grasas</p>
            <p className="font-mono font-bold text-violet-300">{selected.fat}g</p>
          </div>
        </div>
      </div>

      {!compact && (
        <pre className="mt-auto overflow-x-auto rounded-xl border border-white/10 bg-black/45 p-2.5 font-mono text-[10.5px] leading-relaxed text-zinc-300">
          {JSON.stringify({ status: 'ok', kcal: selected.kcal, items: selected.items, latency_ms: 410 })}
        </pre>
      )}
    </div>
  );
};

const EduSyncInteractive: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [attended, setAttended] = useState(25);
  const [promptIdx, setPromptIdx] = useState(0);

  const qa = [
    {
      q: 'Resumen de Angular Signals',
      a: 'Signals actualiza solo los componentes suscritos al estado modificado, reduciendo renders innecesarios.',
    },
    {
      q: 'Buenas prácticas REST API',
      a: 'Usa DTOs tipados, códigos HTTP semánticos y paginación cursor-based para listas grandes.',
    },
  ];

  return (
    <div className="flex h-full flex-col gap-3 bg-[#0e1419] p-4 text-left text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-sky-300">EduSync · Aula + Gemini AI</span>
        <DemoBadge label="Demo mock" />
      </div>

      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
        <div>
          <p className="text-[11px] text-zinc-400">Asistencia sesión actual</p>
          <p className="text-base font-bold text-[#c6ff45]">
            {attended}/28 ({Math.round((attended / 28) * 100)}%)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAttended((n) => (n < 28 ? n + 1 : 25))}
          className="rounded-lg bg-sky-400 px-3 py-1.5 text-[11px] font-bold text-[#06131c] transition hover:bg-white"
        >
          {attended < 28 ? '+ Registrar' : 'Reiniciar'}
        </button>
      </div>

      <div className="rounded-xl border border-sky-400/30 bg-sky-400/10 p-3">
        <div className="flex flex-wrap gap-1.5">
          {qa.map((item, idx) => (
            <button
              key={item.q}
              type="button"
              onClick={() => setPromptIdx(idx)}
              className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
                promptIdx === idx ? 'bg-white text-black' : 'bg-black/30 text-sky-200'
              }`}
            >
              ✦ {item.q}
            </button>
          ))}
        </div>
        {!compact && <p className="mt-2.5 text-xs leading-relaxed text-zinc-100">{qa[promptIdx].a}</p>}
      </div>
    </div>
  );
};

const GManagerInteractive: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [invoices, setInvoices] = useState([
    { id: 'F001-412', client: 'Distribuidora Norte SAC', amount: 4250, paid: true },
    { id: 'F001-413', client: 'Comercial Trujillo EIRL', amount: 1890, paid: false },
  ]);

  const markPaid = (id: string) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, paid: true } : inv)));
  };

  const totalPaid = invoices.filter((i) => i.paid).reduce((a, b) => a + b.amount, 0);

  return (
    <div className="flex h-full flex-col gap-3 bg-[#101511] p-4 text-left text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#c6ff45]">GManager ERP · Laravel</span>
        <DemoBadge label="Cobrado S/ " />
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
        <p className="text-[10px] uppercase text-zinc-400">Facturación cobrada (demo)</p>
        <p className="text-xl font-extrabold text-[#c6ff45]">S/ {totalPaid.toLocaleString('en-US')}</p>
      </div>
      <div className="flex flex-col gap-2">
        {invoices.slice(0, compact ? 1 : 2).map((inv) => (
          <div key={inv.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            <div>
              <p className="text-xs font-semibold text-white">{inv.client}</p>
              <p className="font-mono text-[11px] text-zinc-400">{inv.id} · S/ {inv.amount}</p>
            </div>
            {inv.paid ? (
              <span className="rounded-full bg-[#c6ff45]/15 px-2.5 py-1 text-[10px] font-bold text-[#c6ff45]">Pagada</span>
            ) : (
              <button
                type="button"
                onClick={() => markPaid(inv.id)}
                className="rounded-lg bg-[#c6ff45] px-2.5 py-1 text-[11px] font-bold text-[#09100a]"
              >
                Cobrar
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const MedicalInteractive: React.FC = () => {
  const [selected, setSelected] = useState(0);
  const exams = [
    { name: 'Hemograma Completo', code: 'LAB-892', status: 'Validado · PDF listo', summary: 'Valores dentro de rango normal de referencia.' },
    { name: 'Perfil Lipídico', code: 'LAB-895', status: 'Validado · PDF listo', summary: 'Colesterol total y HDL en rango óptimo.' },
  ];

  return (
    <div className="flex h-full flex-col gap-3 bg-[#0f1419] p-4 text-left text-white sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300">
          <FileText size={14} /> Medical Results
        </span>
        <DemoBadge label="Datos mock" />
      </div>
      <div className="flex flex-col gap-2">
        {exams.map((ex, idx) => (
          <button
            key={ex.code}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-xl border px-3 py-2 text-left transition ${
              selected === idx ? 'border-sky-400/50 bg-sky-400/15' : 'border-white/10 bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>{ex.name}</span>
              <span className="font-mono text-[10px] text-sky-300">{ex.code}</span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-400">{ex.status}</p>
          </button>
        ))}
      </div>
      <p className="mt-auto rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-zinc-300">
        {exams[selected].summary}
      </p>
    </div>
  );
};

const ViveGoodInteractive: React.FC = () => {
  const [habits, setHabits] = useState([
    { id: 1, title: 'Hidratación 2.5L', done: true },
    { id: 2, title: 'Entrenamiento 45 min', done: true },
    { id: 3, title: 'Lectura técnica 20 min', done: false },
  ]);

  const toggle = (id: number) =>
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h)));

  const completed = habits.filter((h) => h.done).length;

  return (
    <div className="flex h-full flex-col gap-3 bg-[#0f1510] p-4 text-left text-white sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#c6ff45]">ViveGood · Offline-first</span>
        <DemoBadge label={`${completed}/${habits.length} hoy`} />
      </div>
      <div className="flex flex-col gap-2">
        {habits.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => toggle(h.id)}
            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition ${
              h.done ? 'border-[#c6ff45]/40 bg-[#c6ff45]/10 text-white' : 'border-white/10 bg-white/[0.03] text-zinc-300'
            }`}
          >
            <span>{h.title}</span>
            <CheckCircle2 size={15} className={h.done ? 'text-[#c6ff45]' : 'text-zinc-600'} />
          </button>
        ))}
      </div>
    </div>
  );
};

const RestoFlowInteractive: React.FC = () => {
  const [orderCount, setOrderCount] = useState(2);
  const [sent, setSent] = useState(false);

  return (
    <div className="flex h-full flex-col gap-3 bg-[#15110d] p-4 text-left text-white sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400">
          <Utensils size={14} /> RestoFlow · Mesa 04
        </span>
        <DemoBadge label="Comanda mock" />
      </div>
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs">
        <div>
          <p className="font-semibold text-white">Lomo Saltado + Chicha Morada</p>
          <p className="text-[11px] text-zinc-400">Ítems en comanda: {orderCount}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setOrderCount((c) => c + 1);
            setSent(false);
          }}
          className="rounded-lg border border-orange-400/40 px-2.5 py-1 text-[11px] font-bold text-orange-300 hover:bg-orange-400 hover:text-black"
        >
          + Plato
        </button>
      </div>
      <button
        type="button"
        onClick={() => setSent(true)}
        className="mt-auto rounded-xl bg-orange-400 px-3 py-2 text-xs font-bold text-[#1a0c04] transition hover:bg-white"
      >
        {sent ? '✓ Comanda enviada a cocina (Firebase)' : `Enviar ${orderCount} ítems a cocina`}
      </button>
    </div>
  );
};

export const InteractiveMockPreview: React.FC<InteractiveMockPreviewProps> = ({ demoId, compact }) => {
  switch (demoId) {
    case 'dechy':
      return <DechyInteractive compact={compact} />;
    case 'enterprise-chat':
      return <EnterpriseChatInteractive compact={compact} />;
    case 'etral':
      return <EtralInteractive compact={compact} />;
    case 'nutrivision':
      return <NutriVisionInteractive compact={compact} />;
    case 'edusync':
      return <EduSyncInteractive compact={compact} />;
    case 'gmanager':
      return <GManagerInteractive compact={compact} />;
    case 'medical':
      return <MedicalInteractive />;
    case 'vivegood':
      return <ViveGoodInteractive />;
    case 'restoflow':
      return <RestoFlowInteractive />;
    default:
      return null;
  }
};
