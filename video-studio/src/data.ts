import type { AccentKey } from './theme';

export interface ShowcaseProject {
  id: 'enterprise-chat' | 'dechy' | 'etral' | 'nutrivision' | 'edusync';
  eyebrow: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  accent: AccentKey;
  tags: string[];
  repoShort: string;
  highlights: { label: string; value: string; detail: string }[];
  windowUrl: string;
}

export const SHOWCASE_PROJECTS: Record<ShowcaseProject['id'], ShowcaseProject> = {
  'enterprise-chat': {
    id: 'enterprise-chat',
    eyebrow: 'COMUNICACIÓN EN TIEMPO REAL · ANGULAR + .NET',
    title: 'Enterprise Real-time Chat',
    subtitle: 'Mensajería corporativa modular con SignalR, JWT y control por roles.',
    problem: 'Equipos operativos dispersos en chats informales sin trazabilidad ni permisos.',
    solution: 'Canales por área en Angular + SignalR con baja latencia y autenticación segura.',
    accent: 'blue',
    tags: ['Angular', 'TypeScript', '.NET', 'SignalR', 'SQL Server', 'JWT'],
    repoShort: 'github.com/Jeysson16/chat-frontend',
    windowUrl: 'sicom.enterprise.app/channels/operaciones',
    highlights: [
      { label: 'Latencia demo', value: '18 ms', detail: 'WebSockets + SignalR' },
      { label: 'Seguridad', value: 'JWT + Roles', detail: 'Acceso por departamento' },
      { label: 'Arquitectura', value: 'Angular Modular', detail: 'Componentes reactivos RxJS' },
    ],
  },
  dechy: {
    id: 'dechy',
    eyebrow: 'SOLUCIÓN EMPRESARIAL · INVENTARIO Y OPERACIÓN',
    title: 'DECHY · Operaciones e Inventario',
    subtitle: 'Control de stock, alertas de reposición y trazabilidad diaria en un solo panel.',
    problem: 'Hojas de cálculo desconectadas, quiebres de stock y baja visibilidad operativa.',
    solution: 'Plataforma centralizada con React, TypeScript y Node.js para operar en tiempo real.',
    accent: 'lime',
    tags: ['React', 'TypeScript', 'Node.js', 'REST API', 'Inventario'],
    repoShort: 'github.com/Jeysson16/dechy-inventario',
    windowUrl: 'dechy-inventario.vercel.app/dashboard',
    highlights: [
      { label: 'Visibilidad', value: '1,248 SKUs', detail: 'Stock centralizado (datos demo)' },
      { label: 'Alertas', value: 'Tiempo real', detail: 'Detección de quiebre de stock' },
      { label: 'Flujo', value: '1 sola vista', detail: 'Entradas, salidas y reportes' },
    ],
  },
  etral: {
    id: 'etral',
    eyebrow: 'BACKOFFICE INDUSTRIAL · GEMELO DIGITAL',
    title: 'ETRAL · Backoffice Industrial',
    subtitle: 'Supervisión de planta, permisos por rol y seguimiento de incidencias operativas.',
    problem: 'Datos críticos de planta aislados y sin control granular de permisos por operador.',
    solution: 'Panel administrativo con telemetría clara, auditoría de eventos y control RBAC.',
    accent: 'orange',
    tags: ['React', 'TypeScript', 'Auth RBAC', 'Backoffice', 'Full Stack'],
    repoShort: 'github.com/Jeysson16/etral-backoffice',
    windowUrl: 'etral-backoffice.vercel.app/planta/monitor',
    highlights: [
      { label: 'OEE simulado', value: '94.2%', detail: 'Monitoreo continuo de líneas' },
      { label: 'Gobierno', value: 'RBAC Granular', detail: 'Supervisor, Planta y Auditor' },
      { label: 'Respuesta', value: 'Alertas vivas', detail: 'Registro inmediato de fallas' },
    ],
  },
  nutrivision: {
    id: 'nutrivision',
    eyebrow: 'PRODUCTO DE IA · VISIÓN COMPUTACIONAL',
    title: 'AI NutriVision',
    subtitle: 'Análisis nutricional automático desde una foto con FastAPI y Gemini Vision.',
    problem: 'Registrar calorías y macronutrientes manualmente toma tiempo y reduce adherencia.',
    solution: 'Microservicio Dockerizado que transforma una imagen en métricas nutricionales JSON.',
    accent: 'violet',
    tags: ['Python', 'FastAPI', 'Gemini Vision', 'Docker', 'REST API'],
    repoShort: 'github.com/Jeysson16/backend-comidas',
    windowUrl: 'api.nutrivision.dev/v1/analyze-meal',
    highlights: [
      { label: 'Pipeline IA', value: 'Foto → JSON', detail: 'Detección de ingredientes' },
      { label: 'Respuesta demo', value: '410 ms', detail: 'API asíncrona en FastAPI' },
      { label: 'Despliegue', value: 'Docker Ready', detail: 'Escalable y desacoplado' },
    ],
  },
  edusync: {
    id: 'edusync',
    eyebrow: 'PRODUCTO EDUCATIVO · AULA + IA',
    title: 'EduSync · Aula Conectada',
    subtitle: 'Asistencia, entregas y asistente de estudio Gemini AI en una sola experiencia.',
    problem: 'Docentes y alumnos pierden seguimiento al saltar entre múltiples herramientas.',
    solution: 'Interfaz unificada para gestión académica con tutoría inteligente integrada.',
    accent: 'blue',
    tags: ['React', 'TypeScript', 'Gemini AI', 'UX', 'EdTech'],
    repoShort: 'github.com/Jeysson16/edusync',
    windowUrl: 'edusync-ashen.vercel.app/aula/ts-avanzado',
    highlights: [
      { label: 'Asistencia demo', value: '92%', detail: 'Registro rápido por sesión' },
      { label: 'Tutor IA', value: 'Gemini AI', detail: 'Explicaciones contextuales 24/7' },
      { label: 'Experiencia', value: '2 Roles', detail: 'Vista Docente y Estudiante' },
    ],
  },
};

export const SHOWREEL_ORDER: ShowcaseProject['id'][] = [
  'enterprise-chat',
  'dechy',
  'etral',
  'nutrivision',
  'edusync',
];
