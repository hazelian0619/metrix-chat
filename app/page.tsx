"use client"

import { useState } from "react"
import { 
  Menu,
  Plus,
  MessageSquare,
  Bell,
  Zap,
  LogIn,
  Sparkles,
  FlaskConical,
  TestTube,
  BarChart3,
  Code2,
  FileEdit,
  Paperclip,
  ArrowRight,
  X,
  Sun,
  Moon,
  Globe
} from "lucide-react"

type Language = "en" | "zh" | "ja"

const translations = {
  en: {
    headline: "Accelerate Your Research",
    subheadline: "From hypothesis to publication, powered by AI",
    placeholder: "Ask anything about your research...",
    try: "Try:",
    upload: "Upload",
    task: "Task",
    chat: "Chat",
    caseGallery: "Case Gallery",
    newProject: "New Project",
    projects: "Projects",
    noProjects: "No projects yet",
    updates: "Updates",
    talkToUs: "Talk to Us",
    credit: "Credit",
    login: "Log In or Sign Up",
    welcome: "Welcome to Medrix",
    continueGithub: "Continue with GitHub",
    continueGoogle: "Continue with Google",
    or: "or",
    email: "Email",
    password: "Password",
    resetPassword: "Reset password",
    logIn: "Log In",
    noAccount: "Don't have an account?",
    signUp: "Sign Up"
  },
  zh: {
    headline: "加速您的研究",
    subheadline: "从假设到发表，AI 全程助力",
    placeholder: "询问任何关于您研究的问题...",
    try: "试试:",
    upload: "上传",
    task: "任务",
    chat: "对话",
    caseGallery: "案例展示",
    newProject: "新建项目",
    projects: "项目",
    noProjects: "暂无项目",
    updates: "更新",
    talkToUs: "联系我们",
    credit: "额度",
    login: "登录或注册",
    welcome: "欢迎使用 Medrix",
    continueGithub: "使用 GitHub 继续",
    continueGoogle: "使用 Google 继续",
    or: "或",
    email: "邮箱",
    password: "密码",
    resetPassword: "重置密码",
    logIn: "登录",
    noAccount: "没有账户?",
    signUp: "注册"
  },
  ja: {
    headline: "研究を加速する",
    subheadline: "仮説から出版まで、AIがサポート",
    placeholder: "研究に関する質問をどうぞ...",
    try: "試す:",
    upload: "アップロード",
    task: "タスク",
    chat: "チャット",
    caseGallery: "事例ギャラリー",
    newProject: "新規プロジェクト",
    projects: "プロジェクト",
    noProjects: "プロジェクトなし",
    updates: "更新情報",
    talkToUs: "お問い合わせ",
    credit: "クレジット",
    login: "ログイン・登録",
    welcome: "Medrix へようこそ",
    continueGithub: "GitHub で続ける",
    continueGoogle: "Google で続ける",
    or: "または",
    email: "メール",
    password: "パスワード",
    resetPassword: "パスワードをリセット",
    logIn: "ログイン",
    noAccount: "アカウントをお持ちでないですか?",
    signUp: "登録"
  }
}

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [selectedMode, setSelectedMode] = useState("general")
  const [hoveredAgent, setHoveredAgent] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState("")
  const [isDark, setIsDark] = useState(false)
  const [lang, setLang] = useState<Language>("en")
  const [showLangMenu, setShowLangMenu] = useState(false)

  const t = translations[lang]

  const agents = [
    { 
      id: "general", 
      icon: Sparkles, 
      label: "General",
      desc: "Versatile assistant for any research question"
    },
    { 
      id: "single-cell", 
      icon: TestTube, 
      label: "Single Cell",
      desc: "scRNA-seq, spatial transcriptomics, multi-omics"
    },
    { 
      id: "code-evolution", 
      icon: Code2, 
      label: "Code Evolution",
      desc: "Optimize bioinformatics pipelines"
    },
    { 
      id: "paper-write", 
      icon: FileEdit, 
      label: "Paper Write",
      desc: "Draft manuscripts and grant proposals"
    },
    { 
      id: "graph-maker", 
      icon: BarChart3, 
      label: "Graph Maker",
      desc: "Publication-ready figures and plots"
    },
    { 
      id: "clinical-research", 
      icon: FlaskConical, 
      label: "Clinical",
      desc: "Trial design and protocol writing"
    },
  ]

  const suggestions = [
    "Analyze scRNA-seq clustering",
    "Draft abstract for Nature", 
    "Generate heatmap from DEGs"
  ]

  const caseGallery = [
    { title: "Single-cell atlas of human lung development", tag: "Single Cell" },
    { title: "Publication figures for Cell paper", tag: "Graph Maker" },
    { title: "Methods section for Phase II trial", tag: "Paper Write" },
    { title: "Seurat to Scanpy migration", tag: "Code" },
    { title: "Systematic review meta-analysis", tag: "Clinical" },
  ]

  // Blue-tinted color system - crisp and vivid
  const colors = {
    bg: isDark ? "#0A0C10" : "#F4F6FA",
    card: isDark ? "#12151C" : "#FFFFFF",
    sidebar: isDark ? "#0A0C10" : "#FFFFFF",
    border: isDark ? "rgba(148,163,194,0.10)" : "rgba(30,60,114,0.08)",
    borderHover: isDark ? "rgba(148,163,194,0.18)" : "rgba(30,60,114,0.14)",
    text: isDark ? "rgba(245,248,255,0.96)" : "rgba(15,30,60,0.94)",
    // Vivid text colors - clear and readable
    textMuted: isDark ? "rgba(148,163,194,0.80)" : "rgba(30,60,114,0.65)",
    textSubtle: isDark ? "rgba(160,175,205,0.92)" : "rgba(25,50,100,0.82)",
    hover: isDark ? "rgba(148,163,194,0.06)" : "rgba(30,60,114,0.04)",
    accent: "#1E90FF",
    accentSoft: isDark ? "rgba(30,144,255,0.12)" : "rgba(30,144,255,0.06)",
    accentBorder: isDark ? "rgba(30,144,255,0.30)" : "rgba(30,144,255,0.20)",
    // Headline glow - stronger and more visible
    headlineGlow: isDark 
      ? "0 0 24px rgba(255,255,255,0.25), 0 0 48px rgba(200,220,255,0.15), 0 0 72px rgba(180,200,255,0.08)" 
      : "0 0 16px rgba(30,144,255,0.22), 0 0 32px rgba(30,144,255,0.12), 0 0 48px rgba(60,120,200,0.06)",
    // Card shadow for hover states
    cardShadowHover: isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 4px 24px rgba(30,60,114,0.08)",
  }

  // System font with light weight
  const displayFont = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif"

  const langLabels = { en: "EN", zh: "中文", ja: "日本語" }

  return (
    <div 
      className="min-h-screen transition-colors duration-500"
      style={{ background: colors.bg, color: colors.text }}
    >
      
      {/* Left Sidebar */}
      <div 
        className="fixed left-0 top-0 h-full z-50 transition-all duration-300 ease-out"
        style={{ 
          width: sidebarOpen ? 220 : 0, 
          overflow: 'hidden',
          background: colors.sidebar,
          borderRight: sidebarOpen ? `1px solid ${colors.border}` : 'none'
        }}
      >
        <div className="w-[220px] h-full flex flex-col">
          <div className="h-14 flex items-center gap-3 px-4">
            <button 
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 -ml-1 rounded-md transition-colors duration-200"
              style={{ color: colors.textSubtle }}
              onMouseEnter={e => e.currentTarget.style.background = colors.hover}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <Menu className="w-4 h-4" />
            </button>
            <span 
              className="text-[11px] tracking-[0.25em] font-light"
              style={{ color: colors.textMuted, fontFamily: displayFont }}
            >
              MEDRIX
            </span>
          </div>

          <div className="px-3 pb-3">
            <button 
              className="w-full flex items-center gap-2 px-3 py-2.5 text-[12px] font-normal rounded-lg transition-all duration-300"
              style={{ 
                color: colors.textSubtle, 
                fontFamily: displayFont
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = colors.hover
                e.currentTarget.style.color = colors.text
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = colors.textSubtle
              }}
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{t.newProject}</span>
            </button>
          </div>

          <div className="mx-4" style={{ borderTop: `1px solid ${colors.border}` }} />

          <div className="flex-1 px-4 pt-4">
            <p 
              className="text-[9px] uppercase tracking-[0.2em] mb-3 font-light" 
              style={{ color: colors.textMuted }}
            >
              {t.projects}
            </p>
            <p className="text-[11px] font-light" style={{ color: colors.textMuted }}>{t.noProjects}</p>
          </div>

          <div className="p-3 space-y-0.5" style={{ borderTop: `1px solid ${colors.border}` }}>
            {[
              { icon: Bell, label: t.updates },
              { icon: MessageSquare, label: t.talkToUs },
              { icon: Zap, label: t.credit },
            ].map(item => (
              <button 
                key={item.label}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[11px] font-normal transition-all duration-300"
                style={{ 
                  color: colors.textSubtle, 
                  fontFamily: displayFont
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = colors.hover
                  e.currentTarget.style.color = colors.text
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = colors.textSubtle
                }}
              >
                <item.icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{item.label}</span>
              </button>
            ))}
            <button 
              onClick={() => setShowLoginModal(true)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[11px] font-normal transition-all duration-300"
              style={{ 
                color: colors.textSubtle, 
                fontFamily: displayFont
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = colors.hover
                e.currentTarget.style.color = colors.text
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = colors.textSubtle
              }}
            >
              <LogIn className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{t.login}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* Main Content */}
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="h-14 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            {!sidebarOpen && (
              <>
                <button 
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-lg transition-colors duration-200"
                  style={{ color: colors.textMuted }}
                  onMouseEnter={e => e.currentTarget.style.background = colors.hover}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <Menu className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <span 
                  className="text-[11px] tracking-[0.25em] font-light"
                  style={{ color: colors.textMuted, fontFamily: displayFont }}
                >
                  MEDRIX
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1">
            {/* Language */}
            <div className="relative">
              <button 
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[10px] font-light transition-colors duration-200"
                style={{ color: colors.textMuted, fontFamily: displayFont }}
                onMouseEnter={e => e.currentTarget.style.background = colors.hover}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{langLabels[lang]}</span>
              </button>
              
              {showLangMenu && (
                <>
                  <div className="fixed inset-0 z-50" onClick={() => setShowLangMenu(false)} />
                  <div 
                    className="absolute right-0 top-full mt-1 py-1 rounded-lg z-50 min-w-[80px]"
                    style={{ 
                      background: colors.card, 
                      border: `1px solid ${colors.border}`,
                      boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.5)' : '0 8px 32px rgba(30,60,114,0.10)'
                    }}
                  >
                    {(["en", "zh", "ja"] as Language[]).map(l => (
                      <button
                        key={l}
                        onClick={() => { setLang(l); setShowLangMenu(false) }}
                        className="w-full px-3 py-1.5 text-left text-[10px] font-light transition-colors duration-200"
                        style={{ 
                          color: lang === l ? colors.accent : colors.textMuted,
                          background: lang === l ? colors.accentSoft : 'transparent',
                          fontFamily: displayFont
                        }}
                        onMouseEnter={e => { if (lang !== l) e.currentTarget.style.background = colors.hover }}
                        onMouseLeave={e => { if (lang !== l) e.currentTarget.style.background = 'transparent' }}
                      >
                        {langLabels[l]}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Theme */}
            <button 
              onClick={() => setIsDark(!isDark)} 
              className="p-2 rounded-md transition-colors duration-200"
              style={{ color: colors.textMuted }}
              onMouseEnter={e => e.currentTarget.style.background = colors.hover}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {isDark ? <Sun className="w-4 h-4" strokeWidth={1.5} /> : <Moon className="w-4 h-4" strokeWidth={1.5} />}
            </button>
          </div>
        </header>

        {/* Center Content - true center relative to viewport */}
        <main className="flex-1 flex justify-center px-6">
          <div className="w-full max-w-[880px] flex flex-col items-center">
            
            {/* Hero */}
            <div className="w-full pt-16 pb-10 text-center">
              <h1 
                className="text-[36px] font-extralight tracking-tight mb-4"
                style={{ 
                  color: colors.text, 
                  fontFamily: displayFont,
                  textShadow: colors.headlineGlow
                }}
              >
                {t.headline}
              </h1>
              <p 
                className="text-[14px] font-light"
                style={{ 
                  color: colors.textSubtle, 
                  fontFamily: displayFont
                }}
              >
                {t.subheadline}
              </p>
            </div>

            {/* Input Card */}
            <div 
              className="w-full rounded-2xl overflow-hidden transition-all duration-300"
              style={{ 
                background: colors.card, 
                border: `1px solid ${colors.border}`,
                boxShadow: isDark ? 'none' : '0 1px 24px rgba(30,60,114,0.04)'
              }}
            >
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t.placeholder}
                className="w-full p-5 bg-transparent resize-none focus:outline-none text-[13px] font-light min-h-[88px]"
                style={{ color: colors.text, fontFamily: displayFont }}
              />

              <div className="px-5 pb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-light" style={{ color: colors.textMuted }}>{t.try}</span>
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setInputValue(s)}
                      className="px-3 py-1 text-[10px] font-light rounded-full transition-all duration-200"
                      style={{ 
                        border: `1px solid ${colors.border}`, 
                        color: colors.textMuted,
                        fontFamily: displayFont
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = colors.borderHover
                        e.currentTarget.style.color = colors.textSubtle
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = colors.border
                        e.currentTarget.style.color = colors.textMuted
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div 
                className="flex items-center justify-between px-5 py-3"
                style={{ borderTop: `1px solid ${colors.border}` }}
              >
                <button 
                  className="flex items-center gap-1.5 text-[10px] font-light px-2.5 py-1.5 rounded-md transition-colors duration-200"
                  style={{ color: colors.textMuted, fontFamily: displayFont }}
                  onMouseEnter={e => e.currentTarget.style.background = colors.hover}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <Paperclip className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {t.upload}
                </button>

                <div className="flex items-center gap-3">
                  <div 
                    className="flex text-[10px] rounded-md overflow-hidden"
                    style={{ border: `1px solid ${colors.border}` }}
                  >
                    <button 
                      className="px-3 py-1.5 font-light transition-colors duration-200"
                      style={{ background: colors.accentSoft, color: colors.accent, fontFamily: displayFont }}
                    >
                      {t.task}
                    </button>
                    <button 
                      className="px-3 py-1.5 font-light transition-colors duration-200" 
                      style={{ color: colors.textMuted, fontFamily: displayFont }}
                    >
                      {t.chat}
                    </button>
                  </div>

                  <button 
                    className="p-2.5 rounded-full transition-all duration-300"
                    style={{ 
                      background: inputValue ? colors.accent : colors.hover,
                      color: inputValue ? 'white' : colors.textMuted
                    }}
                  >
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            {/* Agent Cards - Floating, borderless, elegant */}
            <div className="w-full py-14">
              <div className="w-full grid grid-cols-3 gap-x-6 gap-y-3">
                {agents.map((agent) => {
                  const isHovered = hoveredAgent === agent.id
                  const isSelected = selectedMode === agent.id
                  
                  return (
                    <div
                      key={agent.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedMode(agent.id)}
                      onMouseEnter={() => setHoveredAgent(agent.id)}
                      onMouseLeave={() => setHoveredAgent(null)}
                    >
                      <div 
                        className="py-4 px-1 transition-all duration-700 ease-out"
                        style={{
                          transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                        }}
                      >
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <agent.icon 
                            className="transition-all duration-700 ease-out" 
                            style={{ 
                              width: 15,
                              height: 15,
                              color: isSelected ? colors.accent : colors.textMuted,
                              strokeWidth: 1.5,
                              opacity: isHovered ? 1 : 0.8
                            }}
                          />
                          <span 
                            className="text-[12px] font-light tracking-wide transition-all duration-700 ease-out"
                            style={{ 
                              color: isSelected ? colors.accent : colors.textSubtle,
                              fontFamily: displayFont
                            }}
                          >
                            {agent.label}
                          </span>
                        </div>
                        
                        {/* Description - gentle fade in */}
                        <div 
                          className="overflow-hidden transition-all duration-700 ease-out pl-[23px]"
                          style={{ 
                            maxHeight: isHovered ? 40 : 0,
                            opacity: isHovered ? 1 : 0,
                          }}
                        >
                          <p 
                            className="text-[10px] font-light leading-relaxed pt-0.5"
                            style={{ 
                              color: colors.textMuted, 
                              fontFamily: displayFont,
                            }}
                          >
                            {agent.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Case Gallery */}
            <div className="w-full pb-24">
              <p 
                className="text-center text-[10px] uppercase tracking-[0.2em] font-normal mb-8"
                style={{ color: colors.textMuted }}
              >
                {t.caseGallery}
              </p>
              
              <div 
                className="rounded-2xl overflow-hidden"
                style={{ 
                  border: `1px solid ${colors.border}`,
                  background: colors.card,
                  boxShadow: isDark ? 'none' : '0 2px 16px rgba(30,60,114,0.04)'
                }}
              >
                {caseGallery.map((item, i) => (
                  <div 
                    key={i}
                    className="flex items-center justify-between px-5 py-4 cursor-pointer transition-all duration-400 ease-out"
                    style={{ 
                      borderBottom: i < caseGallery.length - 1 ? `1px solid ${colors.border}` : 'none',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = colors.hover
                      e.currentTarget.style.paddingLeft = '24px'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.paddingLeft = '20px'
                    }}
                  >
                    <span 
                      className="text-[13px] font-normal transition-colors duration-300"
                      style={{ 
                        color: colors.textSubtle, 
                        fontFamily: displayFont
                      }}
                    >
                      {item.title}
                    </span>
                    <span 
                      className="text-[10px] font-normal px-3 py-1 rounded-full"
                      style={{ 
                        background: colors.accentSoft, 
                        color: colors.accent,
                        fontFamily: displayFont
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(20,35,70,0.25)' }}
          onClick={() => setShowLoginModal(false)}
        >
          <div 
            className="w-full max-w-[360px] p-8 rounded-2xl relative"
            style={{ 
              background: colors.card,
              boxShadow: isDark ? '0 24px 64px rgba(0,0,0,0.6)' : '0 24px 64px rgba(30,60,114,0.15)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-md transition-colors duration-200"
              style={{ color: colors.textMuted }}
              onMouseEnter={e => e.currentTarget.style.background = colors.hover}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <h2 
              className="text-[20px] font-light text-center mb-8"
              style={{ color: colors.text, fontFamily: displayFont }}
            >
              {t.welcome}
            </h2>

            <div className="space-y-3 mb-6">
              <button 
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[12px] font-light transition-colors duration-200"
                style={{ 
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                  fontFamily: displayFont
                }}
                onMouseEnter={e => e.currentTarget.style.background = colors.hover}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                {t.continueGithub}
              </button>
              <button 
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[12px] font-light transition-colors duration-200"
                style={{ 
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                  fontFamily: displayFont
                }}
                onMouseEnter={e => e.currentTarget.style.background = colors.hover}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                {t.continueGoogle}
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1" style={{ borderTop: `1px solid ${colors.border}` }} />
              <span className="text-[10px] font-light" style={{ color: colors.textMuted }}>{t.or}</span>
              <div className="flex-1" style={{ borderTop: `1px solid ${colors.border}` }} />
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label 
                  className="text-[10px] font-light mb-1.5 block"
                  style={{ color: colors.textSubtle }}
                >
                  {t.email}
                </label>
                <input 
                  type="email"
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-xl text-[12px] font-light bg-transparent focus:outline-none transition-colors duration-200"
                  style={{ 
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                    fontFamily: displayFont
                  }}
                  onFocus={e => e.currentTarget.style.borderColor = colors.accentBorder}
                  onBlur={e => e.currentTarget.style.borderColor = colors.border}
                />
              </div>
              <div>
                <label 
                  className="text-[10px] font-light mb-1.5 block"
                  style={{ color: colors.textSubtle }}
                >
                  {t.password}
                </label>
                <input 
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl text-[12px] font-light bg-transparent focus:outline-none transition-colors duration-200"
                  style={{ 
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                    fontFamily: displayFont
                  }}
                  onFocus={e => e.currentTarget.style.borderColor = colors.accentBorder}
                  onBlur={e => e.currentTarget.style.borderColor = colors.border}
                />
                <p className="text-right mt-2">
                  <a 
                    href="#" 
                    className="text-[10px] font-light underline"
                    style={{ color: colors.textMuted }}
                  >
                    {t.resetPassword}
                  </a>
                </p>
              </div>
            </div>

            <button 
              className="w-full py-2.5 rounded-xl text-[12px] font-light transition-all duration-300"
              style={{ 
                background: colors.accent,
                color: 'white',
                fontFamily: displayFont
              }}
            >
              {t.logIn}
            </button>

            <p className="text-center mt-6 text-[11px] font-light" style={{ color: colors.textMuted }}>
              {t.noAccount}{' '}
              <a href="#" className="underline" style={{ color: colors.accent }}>{t.signUp}</a>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
