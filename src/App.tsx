import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Waves, 
  Shield, 
  Brain, 
  BarChart3, 
  LogOut, 
  Activity, 
  Clock, 
  Cpu,
  ChevronRight,
  User,
  Lock,
  UserPlus,
  Wrench,
  Leaf,
  Satellite,
  TrendingUp,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  ComposedChart,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import { cn } from './lib/utils';
import { AVATARS } from './constants';
import { TabType, User as UserType, KPI, ChartDataPoint } from './types';

// --- Mock Data Generators ---
const generateChartData = (tab: TabType): any[] => {
  const hours = ['08h', '10h', '12h', '14h', '16h', '18h', '20h', '22h'];
  
  const baseValues: Record<TabType, { det: number, stoch: number, amp: number }> = {
    generation: { det: 12, stoch: 13, amp: 4 },
    stochastic: { det: 0.5, stoch: 0.6, amp: 0.4 },
    infra: { det: 45, stoch: 48, amp: 10 },
    ai: { det: 2, stoch: 2.1, amp: 0.8 },
    analytics: { det: 5, stoch: 6, amp: 3 },
    maintenance: { det: 85, stoch: 88, amp: 5 },
    environment: { det: 22, stoch: 24, amp: 2 },
    satellite: { det: 100, stoch: 105, amp: 15 },
    maregraph: { det: 2.5, stoch: 2.8, amp: 1.2 }
  };

  const config = baseValues[tab];

  if (tab === 'satellite') {
    return [
      { subject: 'Sinal', A: 120, B: 110, fullMark: 150 },
      { subject: 'Latência', A: 98, B: 130, fullMark: 150 },
      { subject: 'Precisão', A: 86, B: 130, fullMark: 150 },
      { subject: 'Cobertura', A: 99, B: 100, fullMark: 150 },
      { subject: 'Estabilidade', A: 85, B: 90, fullMark: 150 },
      { subject: 'Sync', A: 65, B: 85, fullMark: 150 },
    ];
  }

  return hours.map((h, i) => {
    const phase = i / 2;
    const det = config.det + Math.sin(phase) * config.amp;
    const stoch = det + (Math.random() * (config.amp * 0.3));
    
    return {
      time: h,
      deterministic: Number(det.toFixed(2)),
      stochastic: Number(stoch.toFixed(2)),
      variance: Number((Math.random() * (config.amp * 0.1)).toFixed(2)),
      health: 80 + Math.random() * 20
    };
  });
};

const TABS: Record<TabType, string> = {
  generation: 'Geração',
  stochastic: 'Estocástico',
  infra: 'Segurança',
  ai: 'Predição IA',
  analytics: 'Analytics',
  maintenance: 'Manutenção',
  environment: 'Ambiental',
  satellite: 'Satélite',
  maregraph: 'Marégrafo'
};

const TAB_ICONS: Record<TabType, React.ElementType> = {
  generation: Zap,
  stochastic: Waves,
  infra: Shield,
  ai: Brain,
  analytics: BarChart3,
  maintenance: Wrench,
  environment: Leaf,
  satellite: Satellite,
  maregraph: Activity
};

const TAB_TITLES: Record<TabType, string> = {
  generation: 'Eficiência de Geração Maremotriz',
  stochastic: 'Residual de Maré e Forçantes Aleatórias',
  infra: 'Status de Ativos e Risco de Inundação',
  ai: 'Predição Estocástica via Redes Neurais',
  analytics: 'Análise Estatística de Variância',
  maintenance: 'Ciclo de Vida e Saúde de Ativos',
  environment: 'Impacto e Monitoramento Biótico',
  satellite: 'Telemetria Orbital e Geoprocessamento',
  maregraph: 'Monitoramento de Marégrafo em Tempo Real'
};

const TAB_COLORS: Record<TabType, string> = {
  generation: '#0ea5e9',
  stochastic: '#2dd4bf',
  infra: '#f43f5e',
  ai: '#818cf8',
  analytics: '#a855f7',
  maintenance: '#10b981',
  environment: '#22d3ee',
  satellite: '#f59e0b',
  maregraph: '#ec4899'
};

const QUALITATIVE: Record<TabType, string> = {
  generation: "A planta está em regime nominal. O componente estocástico de vento sul está contribuindo positivamente para a inércia das turbinas. Recomendo manter o ângulo de ataque das pás em 12.5° para otimizar o fluxo laminar.",
  stochastic: "O oceano apresenta ruído branco típico com picos de energia em frequências ultra-baixas. Filtros de Kalman operando sem atraso para isolar a maré astronômica da componente meteorológica. Atenção ao swell de SE previsto para as próximas 6 horas.",
  infra: "Todos os ativos elétricos estão fora da zona de perigo. Temperatura nominal nos barramentos de 230kV. O sistema de drenagem da subestação está operando com 40% de capacidade, garantindo margem de segurança contra galgamentos.",
  ai: "O modelo de IA (LSTM-GRU Hybrid) convergiu com erro quadrático médio mínimo. A predição do componente aleatório permite o ajuste antecipado dos inversores de frequência, mitigando flutuações de carga no barramento principal.",
  analytics: "Análise estatística completa via decomposição de Fourier. A variância detectada confirma a estabilidade do oceano nas últimas 24 horas. O teste de hipótese nula para anomalias térmicas foi rejeitado com p < 0.01.",
  maintenance: "O cronograma de manutenção preditiva indica que a Turbina 04 atingiu 8.000 horas de operação. Análise de vibração sugere desgaste incipiente no rolamento principal. Substituição programada para a próxima maré morta.",
  environment: "Níveis de turbidez da água dentro dos parâmetros do CONAMA. O monitoramento acústico passivo não detectou interferência na rota migratória de cetáceos. A salinidade permanece estável em 34.2 PSU.",
  satellite: "Link de telemetria orbital via Starlink/Iridium com 99.8% de disponibilidade. Dados de altimetria de radar confirmam a elevação do nível médio do mar em conformidade com os sensores in-situ. Correção de geóide aplicada com sucesso.",
  maregraph: "Marégrafo de radar com precisão milimétrica. O nível do mar está subindo conforme a maré astronômica, mas com um resíduo positivo de 12cm devido à baixa pressão atmosférica local. Sincronismo de tempo via GPS estável."
};

const TAB_DESCRIPTIONS: Record<TabType, string> = {
  generation: "Monitoramento de potência ativa e reativa gerada pelas turbinas maremotrizes.",
  stochastic: "Análise de componentes não-determinísticas e resíduos meteorológicos.",
  infra: "Vigilância de integridade estrutural e sistemas de proteção elétrica.",
  ai: "Algoritmos de aprendizado profundo para previsão de séries temporais complexas.",
  analytics: "Processamento estatístico avançado e detecção de anomalias em larga escala.",
  maintenance: "Gestão de ativos baseada em condição e planejamento de intervenções.",
  environment: "Controle de parâmetros físico-químicos e biológicos do ecossistema marinho.",
  satellite: "Integração de dados orbitais para calibração de modelos globais.",
  maregraph: "Sensores de nível de alta precisão para monitoramento de marés locais."
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [inputUser, setInputUser] = useState('');
  const [inputPass, setInputPass] = useState('');
  const [selectedAvatarId, setSelectedAvatarId] = useState('yasmin');
  const [message, setMessage] = useState('');
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [currentTime, setCurrentTime] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('generation');
  const [gridHz, setGridHz] = useState(60.01);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTooltip, setActiveTooltip] = useState<TabType | null>(null);

  // Load users from localStorage
  const [users, setUsers] = useState<Record<string, UserType>>(() => {
    const saved = localStorage.getItem('stochas_users');
    return saved ? JSON.parse(saved) : {
      'yasmin': { password: '123', username: 'Yasmin Alencar', avatarId: 'yasmin', role: 'Lead Engineer' }
    };
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
      setGridHz(60 + (Math.random() * 0.04 - 0.02));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = () => {
    const user = users[inputUser.toLowerCase()];
    if (user && user.password === inputPass) {
      setIsLoggedIn(true);
      setCurrentUser(user);
      setMessage('');
    } else {
      setMessage('Acesso Negado: Credenciais Inválidas.');
    }
  };

  const handleRegister = () => {
    if (!inputUser || !inputPass) {
      setMessage('Preencha todos os campos.');
      return;
    }
    const newUsers = {
      ...users,
      [inputUser.toLowerCase()]: { 
        password: inputPass, 
        username: inputUser, 
        avatarId: selectedAvatarId,
        role: AVATARS.find(a => a.id === selectedAvatarId)?.name || 'Engineer'
      }
    };
    setUsers(newUsers);
    localStorage.setItem('stochas_users', JSON.stringify(newUsers));
    setMessage('Conta Criada! Faça o Login.');
    setIsRegistering(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setInputUser('');
    setInputPass('');
  };

  const kpis: Record<TabType, KPI[]> = {
    generation: [
      { label: 'Potência', value: '14.8', unit: 'MW', color: '#0ea5e9' },
      { label: 'Eficiência', value: '92.4', unit: '%', color: '#818cf8' },
      { label: 'Geração', value: '342', unit: 'MWh', color: '#10b981' },
      { label: 'Inércia Grid', value: gridHz.toFixed(2), unit: 'Hz', color: '#f59e0b' }
    ],
    stochastic: [
      { label: 'Desvio σ', value: '0.08', unit: 'm', color: '#22d3ee' },
      { label: 'Surto Met.', value: '+0.15', unit: 'm', color: '#f43f5e' },
      { label: 'Correlação', value: '0.94', unit: 'r', color: '#a855f7' },
      { label: 'Resíduo', value: '0.02', unit: 'm', color: '#10b981' }
    ],
    infra: [
      { label: 'Temp. Barramento', value: '52.4', unit: '°C', color: '#f59e0b' },
      { label: 'Margem Seg.', value: '1.85', unit: 'm', color: '#10b981' },
      { label: 'Pressão Turb.', value: '105', unit: 'kPa', color: '#38bdf8' },
      { label: 'Risco', value: '0.5', unit: '%', color: '#ef4444' }
    ],
    ai: [
      { label: 'Confiança IA', value: '98.2', unit: '%', color: '#818cf8' },
      { label: 'Erro MAE', value: '0.012', unit: 'm', color: '#6366f1' },
      { label: 'Epochs', value: '1200', unit: '', color: '#4f46e5' },
      { label: 'Predição', value: '12', unit: 'h', color: '#10b981' }
    ],
    analytics: [
      { label: 'Média Móvel', value: '2.14', unit: 'm', color: '#0ea5e9' },
      { label: 'Kurtosis', value: '3.02', unit: 'k', color: '#818cf8' },
      { label: 'Skwedness', value: '0.12', unit: 's', color: '#2dd4bf' },
      { label: 'Intervalo 95%', value: '±0.04', unit: 'm', color: '#f43f5e' }
    ],
    maintenance: [
      { label: 'Saúde Geral', value: '88', unit: '%', color: '#10b981' },
      { label: 'MTBF', value: '4200', unit: 'h', color: '#38bdf8' },
      { label: 'Vibração', value: '0.12', unit: 'mm/s', color: '#f59e0b' },
      { label: 'Próxima Rev.', value: '14', unit: 'dias', color: '#818cf8' }
    ],
    environment: [
      { label: 'Turbidez', value: '4.2', unit: 'NTU', color: '#2dd4bf' },
      { label: 'Salinidade', value: '34.2', unit: 'PSU', color: '#0ea5e9' },
      { label: 'Temp. Água', value: '22.8', unit: '°C', color: '#f43f5e' },
      { label: 'Ruído Sub.', value: '85', unit: 'dB', color: '#8b5cf6' }
    ],
    satellite: [
      { label: 'Sinal SNR', value: '42', unit: 'dB', color: '#10b981' },
      { label: 'Latência', value: '24', unit: 'ms', color: '#38bdf8' },
      { label: 'Precisão GPS', value: '0.02', unit: 'm', color: '#818cf8' },
      { label: 'Downlink', value: '120', unit: 'Mbps', color: '#f59e0b' }
    ],
    maregraph: [
      { label: 'Nível Real', value: '2.45', unit: 'm', color: '#ec4899' },
      { label: 'Maré Astr.', value: '2.33', unit: 'm', color: '#818cf8' },
      { label: 'Resíduo', value: '0.12', unit: 'm', color: '#f43f5e' },
      { label: 'Pressão Atm.', value: '1012', unit: 'hPa', color: '#0ea5e9' }
    ]
  };

  const chartData = React.useMemo(() => generateChartData(activeTab), [activeTab]);

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-500",
      isDarkMode ? "bg-[#020617] text-slate-200" : "bg-slate-50 text-slate-900"
    )}>
      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div 
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(circle_at_top_right,#1e1b4b,#020617)] p-4 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-slate-900/80 backdrop-blur-xl max-w-md w-full p-8 rounded-[2rem] border border-sky-500/20 shadow-[0_0_50px_-12px_rgba(14,165,233,0.3)]"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-sky-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(14,165,233,0.5)]">
                  <Zap className="w-10 h-10 text-white fill-white" />
                </div>
                <h1 className="text-3xl font-bold tracking-tighter italic uppercase text-white">
                  Stochas<span className="text-sky-400 font-black">Grid</span>
                </h1>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-3">
                  {isRegistering ? 'Nova Credencial de Engenheiro' : 'Acesso ao Centro de Comando'}
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    value={inputUser}
                    onChange={(e) => setInputUser(e.target.value)}
                    type="text" 
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 outline-none text-sm transition-all text-white placeholder:text-slate-600" 
                    placeholder="ID do Usuário"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    value={inputPass}
                    onChange={(e) => setInputPass(e.target.value)}
                    type="password" 
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 outline-none text-sm transition-all text-white placeholder:text-slate-600" 
                    placeholder="Senha Criptografada"
                  />
                </div>
                
                {isRegistering && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="pt-4 border-t border-slate-800/50"
                  >
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-4 text-center tracking-widest">Selecione seu Perfil Técnico</p>
                    <div className="grid grid-cols-4 gap-3">
                      {AVATARS.map((av) => (
                        <button
                          key={av.id}
                          onClick={() => setSelectedAvatarId(av.id)}
                          className={cn(
                            "group relative aspect-square rounded-2xl bg-slate-800/30 flex items-center justify-center p-2 transition-all hover:bg-slate-800/50",
                            selectedAvatarId === av.id && "ring-2 ring-sky-500 bg-sky-500/10 scale-105"
                          )}
                          title={av.name}
                        >
                          {av.svg}
                          {selectedAvatarId === av.id && (
                            <motion.div layoutId="active-av" className="absolute -top-1 -right-1 w-4 h-4 bg-sky-500 rounded-full flex items-center justify-center">
                              <ChevronRight className="w-3 h-3 text-white" />
                            </motion.div>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <button 
                  onClick={isRegistering ? handleRegister : handleLogin}
                  className="w-full bg-sky-600 hover:bg-sky-500 text-white py-4 rounded-2xl font-black text-sm transition-all shadow-lg shadow-sky-900/20 active:scale-[0.98] mt-4 flex items-center justify-center gap-2 group"
                >
                  {isRegistering ? <UserPlus className="w-4 h-4" /> : <Activity className="w-4 h-4 group-hover:animate-pulse" />}
                  <span>{isRegistering ? 'FINALIZAR CADASTRO' : 'CONECTAR AO GRID'}</span>
                </button>

                <button 
                  onClick={() => setIsRegistering(!isRegistering)}
                  className="w-full text-[10px] text-slate-500 font-bold hover:text-sky-400 uppercase tracking-widest transition-colors py-2"
                >
                  {isRegistering ? 'Voltar para Login' : 'Novo Engenheiro? Criar Conta'}
                </button>
                
                {message && (
                  <p className="text-rose-400 text-[10px] text-center font-bold uppercase mt-2 animate-pulse">
                    {message}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "flex h-screen overflow-hidden transition-colors duration-500",
              isDarkMode ? "bg-[#020617]" : "bg-slate-50"
            )}
          >
            {/* SIDEBAR */}
            <aside className={cn(
              "w-72 backdrop-blur-xl border-r hidden lg:flex flex-col transition-colors duration-500 relative z-[60]",
              isDarkMode ? "bg-slate-900/50 border-slate-800/50" : "bg-white/80 border-slate-200"
            )}>
              <div className="p-8 border-b border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-500 rounded-xl shadow-[0_0_15px_rgba(14,165,233,0.4)]">
                    <Zap className="w-5 h-5 text-white fill-white" />
                  </div>
                  <span className={cn(
                    "font-bold text-xl tracking-tighter italic",
                    isDarkMode ? "text-white" : "text-slate-900"
                  )}>STOCHAS<span className="text-sky-400">GRID</span></span>
                </div>
              </div>
              
              <nav className="flex-1 p-4 space-y-1 mt-4">
                {(Object.entries(TABS) as [TabType, string][]).map(([key, label]) => {
                  const Icon = TAB_ICONS[key];
                  return (
                    <div key={key} className="relative flex items-center group/tab">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveTooltip(activeTooltip === key ? null : key);
                        }}
                        className={cn(
                          "p-3.5 rounded-l-xl transition-all border-l-4",
                          activeTab === key 
                            ? "bg-sky-500/20 text-sky-400 border-sky-500" 
                            : "border-transparent text-slate-500 hover:text-sky-400 hover:bg-slate-800/30"
                        )}
                      >
                        <Icon className={cn("w-4 h-4", activeTab === key && "animate-pulse")} />
                      </button>
                      
                      <button 
                        onClick={() => {
                          setActiveTab(key);
                          setActiveTooltip(null);
                        }}
                        className={cn(
                          "flex-1 py-3.5 pr-4 text-left text-sm font-medium transition-all rounded-r-xl",
                          activeTab === key 
                            ? "bg-sky-500/10 text-sky-400" 
                            : cn(
                                "transition-colors",
                                isDarkMode ? "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                              )
                        )}
                      >
                        {label}
                      </button>
                      
                      <AnimatePresence>
                        {activeTooltip === key && (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className={cn(
                              "absolute left-full ml-4 top-0 w-72 p-5 rounded-2xl border shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-[100] backdrop-blur-2xl",
                              isDarkMode ? "bg-slate-900/95 border-slate-700 text-slate-300" : "bg-white/95 border-slate-200 text-slate-600"
                            )}
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <div className="p-1.5 bg-sky-500/10 rounded-lg">
                                <Icon className="w-3.5 h-3.5 text-sky-500" />
                              </div>
                              <span className="text-[10px] font-black uppercase tracking-widest text-sky-500">{label}</span>
                            </div>
                            <p className="text-xs leading-relaxed font-medium">{TAB_DESCRIPTIONS[key]}</p>
                            <div className={cn(
                              "absolute top-6 -left-2 w-4 h-4 rotate-45 border-l border-b",
                              isDarkMode ? "bg-slate-900/95 border-slate-700" : "bg-white/95 border-slate-200"
                            )} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              {/* USER PROFILE */}
              <div className={cn(
                "p-6 border-t flex items-center gap-4 transition-colors duration-500",
                isDarkMode ? "border-slate-800/50 bg-slate-950/30" : "border-slate-200 bg-slate-50/50"
              )}>
                <div className={cn(
                  "w-12 h-12 rounded-2xl border-2 shadow-lg p-1 overflow-hidden",
                  isDarkMode ? "bg-slate-800 border-sky-500/50" : "bg-white border-sky-500/30"
                )}>
                  {currentUser && AVATARS.find(a => a.id === currentUser.avatarId)?.svg}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-xs font-black uppercase truncate tracking-tight",
                    isDarkMode ? "text-white" : "text-slate-900"
                  )}>
                    {currentUser?.username || 'Engenheiro'}
                  </p>
                  <p className="text-[9px] text-sky-500 font-bold uppercase tracking-widest">
                    {currentUser?.role || 'Lead Engineer'}
                  </p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-all"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col overflow-y-auto relative">
              {/* HEADER */}
              <header className={cn(
                "h-20 backdrop-blur-md border-b px-8 flex items-center justify-between sticky top-0 z-50 transition-colors duration-500",
                isDarkMode ? "bg-slate-900/50 border-slate-800/50" : "bg-white/80 border-slate-200"
              )}>
                <div className="flex flex-col">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-500 mb-1">
                    System Node: Alpha-01
                  </h2>
                  <h1 className={cn(
                    "text-sm font-bold uppercase tracking-widest",
                    isDarkMode ? "text-white" : "text-slate-900"
                  )}>
                    {TAB_TITLES[activeTab]}
                  </h1>
                </div>
                <div className="flex items-center gap-6">
                  <button 
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className={cn(
                      "p-2 rounded-xl border transition-all",
                      isDarkMode ? "bg-slate-800 border-slate-700 text-yellow-400" : "bg-slate-100 border-slate-200 text-slate-600"
                    )}
                  >
                    {isDarkMode ? <Clock className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                  </button>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      GRID SYNC: {gridHz.toFixed(2)} HZ
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-700/50">
                    <Clock className="w-3 h-3" />
                    {currentTime}
                  </div>
                </div>
              </header>

              <div className="p-8 max-w-7xl mx-auto w-full">
                {/* KPI GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {kpis[activeTab].map((kpi, idx) => (
                    <motion.div 
                      key={kpi.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={cn(
                        "backdrop-blur-sm p-6 rounded-3xl border relative overflow-hidden group hover:border-sky-500/30 transition-all",
                        isDarkMode ? "bg-slate-900/40 border-slate-800/50" : "bg-white border-slate-200 shadow-sm"
                      )}
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent -mr-8 -mt-8 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-all" />
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] relative z-10">
                        {kpi.label}
                      </span>
                      <div className={cn(
                        "flex items-baseline gap-2 mt-3 font-bold text-3xl font-mono tracking-tighter relative z-10",
                        isDarkMode ? "text-white" : "text-slate-900"
                      )}>
                        <span>{kpi.value}</span>
                        <span className="text-xs text-slate-500 font-normal uppercase tracking-widest">{kpi.unit}</span>
                      </div>
                      <div 
                        className="absolute bottom-0 left-0 h-1 transition-all group-hover:h-1.5" 
                        style={{ backgroundColor: kpi.color, width: '100%' }} 
                      />
                    </motion.div>
                  ))}
                </div>

                {/* CHART SECTION */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={cn(
                    "backdrop-blur-sm rounded-[2.5rem] p-8 mb-8 border shadow-2xl transition-colors duration-500",
                    isDarkMode ? "bg-slate-900/40 border-slate-800/50" : "bg-white border-slate-200 shadow-slate-200/50"
                  )}
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-2 rounded-xl",
                        isDarkMode ? "bg-slate-800" : "bg-slate-100"
                      )}>
                        <Activity className="w-5 h-5 text-sky-400" />
                      </div>
                      <h3 className={cn(
                        "text-lg font-bold tracking-tight",
                        isDarkMode ? "text-white" : "text-slate-900"
                      )}>Análise Temporal de Fluxo</h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-slate-500/50" />
                        <span className={cn(
                          "text-[10px] font-bold uppercase",
                          isDarkMode ? "text-slate-400" : "text-slate-600"
                        )}>Determinístico</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-sky-500" />
                        <span className={cn(
                          "text-[10px] font-bold uppercase",
                          isDarkMode ? "text-slate-400" : "text-slate-600"
                        )}>Estocástico</span>
                      </div>
                    </div>
                  </div>

                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeTab === 'analytics' ? (
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#e2e8f0"} vertical={false} />
                          <XAxis 
                            dataKey="time" 
                            stroke={isDarkMode ? "#475569" : "#94a3b8"} 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                            dy={10}
                          />
                          <YAxis 
                            stroke={isDarkMode ? "#475569" : "#94a3b8"} 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                            dx={-10}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', 
                              border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0', 
                              borderRadius: '12px',
                              color: isDarkMode ? '#ffffff' : '#0f172a'
                            }}
                            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                          />
                          <Bar dataKey="stochastic" radius={[4, 4, 0, 0]}>
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#0ea5e9' : '#38bdf8'} />
                            ))}
                          </Bar>
                        </BarChart>
                      ) : activeTab === 'satellite' ? (
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                          <PolarGrid stroke={isDarkMode ? "#1e293b" : "#e2e8f0"} />
                          <PolarAngleAxis dataKey="subject" stroke={isDarkMode ? "#475569" : "#94a3b8"} fontSize={10} />
                          <PolarRadiusAxis angle={30} domain={[0, 150]} stroke={isDarkMode ? "#475569" : "#94a3b8"} fontSize={8} />
                          <Radar
                            name="Atual"
                            dataKey="A"
                            stroke="#0ea5e9"
                            fill="#0ea5e9"
                            fillOpacity={0.6}
                          />
                          <Radar
                            name="Referência"
                            dataKey="B"
                            stroke="#818cf8"
                            fill="#818cf8"
                            fillOpacity={0.3}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', 
                              border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0', 
                              borderRadius: '12px' 
                            }}
                          />
                        </RadarChart>
                      ) : activeTab === 'maintenance' ? (
                        <ComposedChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#e2e8f0"} vertical={false} />
                          <XAxis dataKey="time" stroke={isDarkMode ? "#475569" : "#94a3b8"} fontSize={10} tickLine={false} axisLine={false} dy={10} />
                          <YAxis stroke={isDarkMode ? "#475569" : "#94a3b8"} fontSize={10} tickLine={false} axisLine={false} dx={-10} />
                          <Tooltip contentStyle={{ 
                            backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', 
                            border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0', 
                            borderRadius: '12px' 
                          }} />
                          <Bar dataKey="health" fill="#10b981" radius={[4, 4, 0, 0]} opacity={0.3} />
                          <Line type="monotone" dataKey="stochastic" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, fill: '#0ea5e9' }} />
                        </ComposedChart>
                      ) : (
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorStochastic" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#e2e8f0"} vertical={false} />
                          <XAxis 
                            dataKey="time" 
                            stroke={isDarkMode ? "#475569" : "#94a3b8"} 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                            dy={10}
                          />
                          <YAxis 
                            stroke={isDarkMode ? "#475569" : "#94a3b8"} 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                            dx={-10}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', 
                              border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0', 
                              borderRadius: '12px',
                              color: isDarkMode ? '#ffffff' : '#0f172a'
                            }}
                            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="deterministic" 
                            stroke="#475569" 
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            fill="transparent" 
                          />
                          <Area 
                            type="monotone" 
                            dataKey="stochastic" 
                            stroke={TAB_COLORS[activeTab]} 
                            strokeWidth={4}
                            fillOpacity={1} 
                            fill={`url(#colorStochastic-${activeTab})`} 
                          />
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                    <div className="hidden">
                      <svg>
                        <defs>
                          {Object.entries(TAB_COLORS).map(([key, color]) => (
                            <linearGradient key={key} id={`colorStochastic-${key}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                              <stop offset="95%" stopColor={color} stopOpacity={0}/>
                            </linearGradient>
                          ))}
                        </defs>
                      </svg>
                    </div>
                  </div>
                </motion.div>

                {/* ENGINEER REPORT */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-sky-500/5 border-l-4 border-sky-500 p-8 rounded-r-[2rem] rounded-l-lg relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Cpu className="w-24 h-24 text-sky-500" />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center">
                      <Brain className="w-4 h-4 text-sky-400" />
                    </div>
                    <h4 className="text-[10px] font-black text-sky-400 uppercase tracking-[0.3em]">
                      Relatório Técnico Oceanográfico
                    </h4>
                  </div>
                  <p className={cn(
                    "text-sm leading-relaxed italic font-medium max-w-3xl",
                    isDarkMode ? "text-slate-300" : "text-slate-700"
                  )}>
                    "{QUALITATIVE[activeTab]}"
                  </p>
                  <div className="mt-6 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                      Assinado Digitalmente pelo Centro de Controle StochasGrid
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* FOOTER DECORATION */}
              <div className="mt-auto p-8 flex justify-between items-center opacity-30 pointer-events-none">
                <div className="text-[8px] font-mono tracking-widest uppercase">
                  StochasGrid v4.2.0 // Kernel: 0x882F // Status: Operational
                </div>
                <div className="flex gap-4">
                  <div className={cn(
                    "w-12 h-1 rounded-full overflow-hidden",
                    isDarkMode ? "bg-slate-800" : "bg-slate-200"
                  )}>
                    <div className="w-1/2 h-full bg-sky-500 animate-[shimmer_2s_infinite]" />
                  </div>
                  <div className={cn(
                    "w-12 h-1 rounded-full overflow-hidden",
                    isDarkMode ? "bg-slate-800" : "bg-slate-200"
                  )}>
                    <div className="w-3/4 h-full bg-emerald-500 animate-[shimmer_3s_infinite]" />
                  </div>
                </div>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>
    </div>
  );
}
