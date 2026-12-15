import { useEffect, useMemo, useRef, useState } from 'react'
import { PHASES, PROJECTS, ERRORS, CHEATS, SCHEDULE, BADGES, LEVELS } from './data.js'
import {
  firebaseConfigured, subscribeAuth, signInWithGoogle, signInWithEmail,
  createAccountWithEmail, signOutUser, loadCloudProgress, saveCloudProgress,
  listenCloudProgress,
} from './firebase.js'

const KEY = 'mern-quest-v1'
const META_KEY = 'mern-quest-v1-meta'
const THEME_KEY = 'mern-quest-theme'
const XP = { sub: 10, problem: 25, quiz: 20, boss: 100 }
const ALL_TOPICS = PHASES.flatMap((p) => p.topics.map((t) => ({ ...t, phase: p })))
const TOTAL_XP = ALL_TOPICS.filter((t) => !t.optional).reduce((n, t) => n + t.subs.length * XP.sub + t.problems.length * XP.problem + XP.quiz, 0) + PHASES.length * XP.boss

const emptyState = () => ({
  done: {}, solved: {}, quiz: {}, bosses: {}, bookmarks: {}, revise: {},
  notes: {}, activity: {}, studyMins: {}, weeklyGoal: 5, unlocked: {}, lastTopic: null,
})
function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...emptyState(), ...JSON.parse(raw) }
  } catch { /* ignore */ }
  return emptyState()
}
function loadMeta() {
  try { return JSON.parse(localStorage.getItem(META_KEY)) || {} } catch { return {} }
}
const stateHash = (st) => JSON.stringify(st)
const hasProgress = (st) => Boolean(st) && (
  Object.values(st.done || {}).some(Boolean) ||
  Object.values(st.solved || {}).some(Boolean) ||
  Object.values(st.bosses || {}).some(Boolean))
const dateKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

function computeStats(s) {
  const doneSubs = Object.values(s.done).filter(Boolean).length
  const problemsSolved = Object.values(s.solved).filter(Boolean).length
  const quizCorrect = Object.values(s.quiz).filter(Boolean).length
  const bossesPassed = Object.values(s.bosses).filter(Boolean).length
  const xp = doneSubs * XP.sub + problemsSolved * XP.problem + quizCorrect * XP.quiz + bossesPassed * XP.boss
  const topicDone = (id) => {
    const t = ALL_TOPICS.find((x) => x.id === id)
    return t && t.subs.every((_, i) => s.done[`${id}:${i}`])
  }
  const phaseDone = (id) => {
    const p = PHASES.find((x) => x.id === id)
    if (!p) return false
    const required = p.topics.filter((t) => !t.optional)
    const groups = [...new Set(p.topics.filter((t) => t.optional).map((t) => t.optionalGroup || t.id))]
    return required.every((t) => topicDone(t.id)) &&
      groups.every((g) => p.topics.some((t) => t.optional && (t.optionalGroup || t.id) === g && topicDone(t.id)))
  }
  // streaks
  const days = new Set(Object.keys(s.activity).filter((k) => s.activity[k] > 0))
  let streak = 0
  const cursor = new Date()
  if (!days.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1)
  while (days.has(dateKey(cursor))) { streak++; cursor.setDate(cursor.getDate() - 1) }
  let bestStreak = 0, run = 0
  const sorted = [...days].sort()
  let prev = null
  for (const d of sorted) {
    if (prev && (new Date(d) - new Date(prev)) / 86400000 === 1) run++
    else run = 1
    bestStreak = Math.max(bestStreak, run)
    prev = d
  }
  const levelIdx = LEVELS.reduce((acc, l, i) => (xp >= l.xp ? i : acc), 0)
  return {
    doneSubs, problemsSolved, quizCorrect, bossesPassed, xp, topicDone, phaseDone,
    streak, bestStreak, percent: Math.min(100, Math.round((xp / TOTAL_XP) * 100)),
    level: LEVELS[levelIdx], nextLevel: LEVELS[levelIdx + 1] || null,
    totalSubs: ALL_TOPICS.filter((t) => !t.optional).reduce((n, t) => n + t.subs.length, 0),
  }
}

export default function App() {
  const [state, setState] = useState(loadState)
  const [view, setView] = useState('home') // home | map | topic | projects | errors | cheats | schedule | stats
  const [user, setUser] = useState(null)
  const [syncStatus, setSyncStatus] = useState(firebaseConfigured ? 'signed-out' : 'local')
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'dark')
  const stateRef = useRef(state)
  const userRef = useRef(null)
  const localUpdatedAt = useRef(loadMeta().updatedAt || 0)
  const lastSyncedHash = useRef(null)
  const applyingRemote = useRef(false)
  const firstSave = useRef(true)
  const writeTimer = useRef(null)
  const [topicId, setTopicId] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [bossPhase, setBossPhase] = useState(null)
  const [toast, setToast] = useState(null)
  const [confetti, setConfetti] = useState(0)
  const fileRef = useRef(null)
  const stats = useMemo(() => computeStats(state), [state])
  const earnedBadges = useMemo(() => BADGES.filter((b) => b.test(stats)), [stats])
  const prevBadges = useRef(new Set(earnedBadges.map((b) => b.id)))
  const prevLevel = useRef(stats.level.name)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const scheduleCloudWrite = () => {
    if (!firebaseConfigured || !userRef.current) return
    clearTimeout(writeTimer.current)
    writeTimer.current = setTimeout(async () => {
      const uid = userRef.current?.uid
      if (!uid) return
      if (!navigator.onLine) { setSyncStatus('offline'); return }
      setSyncStatus('syncing')
      try {
        lastSyncedHash.current = stateHash(stateRef.current)
        await saveCloudProgress(uid, stateRef.current)
        setSyncStatus('synced')
      } catch {
        setSyncStatus(navigator.onLine ? 'error' : 'offline')
      }
    }, 1500)
  }

  // Local-first save: localStorage instantly, Firestore debounced.
  useEffect(() => {
    stateRef.current = state
    localStorage.setItem(KEY, JSON.stringify(state))
    if (firstSave.current) { firstSave.current = false; return }
    if (applyingRemote.current) { applyingRemote.current = false; return }
    localUpdatedAt.current = Date.now()
    localStorage.setItem(META_KEY, JSON.stringify({ updatedAt: localUpdatedAt.current }))
    scheduleCloudWrite()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  // Auth + cloud load/merge + live listener.
  useEffect(() => {
    if (!firebaseConfigured) return undefined
    let unlisten = null
    const applyRemote = (progress, updatedAtMs) => {
      applyingRemote.current = true
      lastSyncedHash.current = stateHash(progress)
      localUpdatedAt.current = updatedAtMs || Date.now()
      localStorage.setItem(META_KEY, JSON.stringify({ updatedAt: localUpdatedAt.current }))
      setState({ ...emptyState(), ...progress })
    }
    const unsubAuth = subscribeAuth(async (u) => {
      userRef.current = u
      setUser(u)
      if (unlisten) { unlisten(); unlisten = null }
      if (!u) { setSyncStatus('signed-out'); return }
      setSyncStatus('syncing')
      try {
        const cloud = await loadCloudProgress(u.uid)
        const local = stateRef.current
        if (cloud?.progress && cloud.updatedAtMs > localUpdatedAt.current) {
          applyRemote(cloud.progress, cloud.updatedAtMs) // cloud newer wins
        } else if (hasProgress(local) || !cloud?.progress) {
          // First-login migration / local newer: upload local, never wipe it.
          lastSyncedHash.current = stateHash(local)
          await saveCloudProgress(u.uid, local)
        }
        setSyncStatus(navigator.onLine ? 'synced' : 'offline')
      } catch {
        setSyncStatus(navigator.onLine ? 'error' : 'offline')
      }
      unlisten = listenCloudProgress(u.uid, (cloud) => {
        if (!cloud?.progress || cloud.pending) return
        const hash = stateHash(cloud.progress)
        if (hash === lastSyncedHash.current || hash === stateHash(stateRef.current)) return
        if (cloud.updatedAtMs > localUpdatedAt.current) {
          applyRemote(cloud.progress, cloud.updatedAtMs)
          setSyncStatus('synced')
          setToast('☁️ Progress synced from another device')
        }
      }, () => setSyncStatus(navigator.onLine ? 'error' : 'offline'))
    })
    const onOnline = () => { if (userRef.current) scheduleCloudWrite() }
    const onOffline = () => { if (userRef.current) setSyncStatus('offline') }
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      unsubAuth()
      if (unlisten) unlisten()
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const doSignInGoogle = async () => {
    setSyncStatus('signing-in')
    try { await signInWithGoogle() }
    catch { setSyncStatus('signed-out'); setToast('⚠️ Sign-in failed or was cancelled') }
  }
  const doSignOut = async () => {
    await signOutUser() // local copy stays on this device
    setToast('Signed out — progress kept on this device')
  }
  useEffect(() => {
    const fresh = earnedBadges.filter((b) => !prevBadges.current.has(b.id))
    if (fresh.length && prevBadges.current.size >= 0 && state.doneSubs !== undefined) {
      const f = fresh[fresh.length - 1]
      if (stats.xp > 0) { setToast(`${f.icon} Badge unlocked: ${f.name}`); setConfetti((c) => c + 1) }
    }
    prevBadges.current = new Set(earnedBadges.map((b) => b.id))
    if (prevLevel.current !== stats.level.name && stats.xp > 0) {
      setToast(`${stats.level.icon} Level up! You are now ${stats.level.name}`)
      setConfetti((c) => c + 1)
    }
    prevLevel.current = stats.level.name
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earnedBadges, stats.level.name])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4200)
    return () => clearTimeout(t)
  }, [toast])

  const touch = (s) => {
    const k = dateKey()
    return { ...s, activity: { ...s.activity, [k]: (s.activity[k] || 0) + 1 } }
  }
  const update = (fn, celebrate = false) =>
    setState((s) => {
      const next = fn(s)
      return celebrate ? touch(next) : next
    })

  const phaseUnlocked = (idx) =>
    idx === 0 || state.bosses[PHASES[idx - 1].id] || state.unlocked[PHASES[idx].id]

  const openTopic = (id) => {
    setTopicId(id); setView('topic')
    update((s) => ({ ...s, lastTopic: id }))
    window.scrollTo({ top: 0 })
  }
  const go = (v) => { setView(v); window.scrollTo({ top: 0 }) }

  const optionalSatisfied = (t) => t.optional &&
    ALL_TOPICS.some((x) => x.optional && x.optionalGroup === t.optionalGroup && stats.topicDone(x.id))
  const continueTopic =
    ALL_TOPICS.find((t) => t.id === state.lastTopic && !stats.topicDone(t.id) && !optionalSatisfied(t)) ||
    ALL_TOPICS.find((t) => !stats.topicDone(t.id) && !optionalSatisfied(t) && phaseUnlocked(PHASES.findIndex((p) => p.id === t.phase.id))) ||
    ALL_TOPICS[0]

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `mern-quest-progress-${dateKey()}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }
  const importProgress = (file) => {
    file.text().then((text) => {
      try {
        const parsed = JSON.parse(text)
        setState({ ...emptyState(), ...parsed })
        setToast('✅ Progress imported')
      } catch { setToast('⚠️ That file is not valid progress JSON') }
    })
  }

  const topic = ALL_TOPICS.find((t) => t.id === topicId)
  const levelProgress = stats.nextLevel
    ? Math.round(((stats.xp - stats.level.xp) / (stats.nextLevel.xp - stats.level.xp)) * 100)
    : 100

  return (
    <div className="app">
      {confetti > 0 && <Confetti key={confetti} />}
      {toast && <div className="toast" role="status">{toast}</div>}

      <aside className="sidebar">
        <button className="brand" onClick={() => go('home')}>
          <LogoMark />
          <span className="brand-text">MERN <strong>Quest</strong></span>
        </button>
        <nav className="side-nav" aria-label="Main">
          {NAV_ITEMS.map(([v, icon, label]) => (
            <button key={v} className={view === v || (v === 'map' && view === 'topic') ? 'side-btn active' : 'side-btn'}
              onClick={() => go(v)}><span className="side-icon">{icon}</span><span className="side-label">{label}</span></button>
          ))}
        </nav>
        <div className="side-foot">
          <span className="pill" title="Level">{stats.level.icon} {stats.level.name}</span>
          <span className="pill xp" title="Experience points">⚡ {stats.xp} XP</span>
          <span className="pill" title="Study streak">🔥 {stats.streak}d</span>
        </div>
      </aside>

      <div className="content-col">
      <header className="topbar">
        <button className="brand brand-mobile" onClick={() => go('home')}>
          <LogoMark />
          <span>MERN <strong>Quest</strong></span>
        </button>
        <input className="search top-search" type="search" placeholder="🔍 Search topics…"
          value={search} aria-label="Search topics"
          onChange={(e) => { setSearch(e.target.value); if (view !== 'map') setView('map') }} />
        <div className="top-actions">
          <SyncBadge status={syncStatus} user={user} onSignIn={doSignInGoogle} onSignOut={doSignOut} />
          <button className="icon-btn" title="Toggle light/dark theme" aria-label="Toggle light/dark theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀️' : '🌙'}</button>
        </div>
      </header>

      <main className="main">
        {view === 'home' && (
          <HomeView state={state} stats={stats} continueTopic={continueTopic} user={user}
            levelProgress={levelProgress} openTopic={openTopic} go={go}
            phaseUnlocked={phaseUnlocked} earnedBadges={earnedBadges} />
        )}
        {view === 'map' && (
          <MapView
            state={state} stats={stats} search={search} setSearch={setSearch}
            filter={filter} setFilter={setFilter} openTopic={openTopic}
            phaseUnlocked={phaseUnlocked} continueTopic={continueTopic}
            levelProgress={levelProgress}
            onBoss={setBossPhase}
            onUnlockAnyway={(pid) => update((s) => ({ ...s, unlocked: { ...s.unlocked, [pid]: true } }))}
          />
        )}
        {view === 'topic' && topic && (
          <TopicView topic={topic} state={state} update={update} openTopic={openTopic} go={go} setToast={setToast} />
        )}
        {view === 'projects' && <ProjectsView />}
        {view === 'errors' && <ErrorsView />}
        {view === 'cheats' && <CheatsView />}
        {view === 'schedule' && <ScheduleView />}
        {view === 'stats' && (
          <StatsView state={state} stats={stats} earnedBadges={earnedBadges} update={update}
            exportProgress={exportProgress} fileRef={fileRef} importProgress={importProgress} setToast={setToast}
            user={user} syncStatus={syncStatus} onSignIn={doSignInGoogle} onSignOut={doSignOut} />
        )}
      </main>

      <footer className="footer">
        MERN Quest · JavaScript → React → Node → MongoDB → Next.js → System Design ·
        {firebaseConfigured
          ? ' Sign in to sync progress across laptop and phone; export from Stats as backup.'
          : ' Local only — add Firebase config to sync across devices (see README).'}
      </footer>
      </div>

      <nav className="bottom-nav" aria-label="Main mobile">
        {NAV_ITEMS.map(([v, icon, label]) => (
          <button key={v} className={view === v || (v === 'map' && view === 'topic') ? 'bottom-btn active' : 'bottom-btn'}
            onClick={() => go(v)}><span className="bottom-icon">{icon}</span><span>{label.split(' ')[0]}</span></button>
        ))}
      </nav>

      {bossPhase && (
        <BossModal phase={bossPhase} onClose={() => setBossPhase(null)}
          onPass={() => {
            update((s) => ({ ...s, bosses: { ...s.bosses, [bossPhase.id]: true } }), true)
            setToast(`⚔️ Boss defeated! ${bossPhase.title} cleared — next phase unlocked`)
            setConfetti((c) => c + 1)
            setBossPhase(null)
          }} />
      )}
    </div>
  )
}

const NAV_ITEMS = [
  ['home', '🏠', 'Dashboard'], ['map', '🗺️', 'Quest Map'], ['projects', '🏗️', 'Projects'],
  ['errors', '🛠️', 'Error Fixes'], ['cheats', '📋', 'Cheat Sheets'],
  ['schedule', '📅', '14-Week Plan'], ['stats', '🏆', 'Stats & Badges'],
]

function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="mq-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d3ee" /><stop offset="0.55" stopColor="#818cf8" />
          <stop offset="1" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#mq-g)" opacity="0.18" />
      <path d="M24 10 40 19 24 28 8 19Z" fill="#f7df1e" />
      <path d="M8 26 24 35 40 26" fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
      <path d="M8 33 24 42 40 33" fill="none" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

function SyncBadge({ status, user, onSignIn, onSignOut }) {
  if (!firebaseConfigured) return <span className="sync-badge" title="Add Firebase config to sync across devices">💾 Local only</span>
  if (status === 'signing-in') return <span className="sync-badge">Signing in…</span>
  if (!user) return <button className="btn small primary" onClick={onSignIn}>Sign in with Google</button>
  const label = { synced: '☁️ Synced ✓', syncing: '☁️ Syncing…', offline: '📴 Offline (will sync)', error: '⚠️ Sync error' }[status] || '☁️ Synced ✓'
  return (
    <span className="sync-wrap">
      {user.photoURL && (
        <img className="user-avatar" src={user.photoURL} alt="" referrerPolicy="no-referrer"
          title={user.displayName || user.email || ''} />
      )}
      <span className="sync-badge" title={user.email || ''}>{label}</span>
      <button className="link-btn" onClick={onSignOut}>Sign out</button>
    </span>
  )
}

function Ring({ value, size = 64, stroke = 7, color = '#22d3ee', label }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.min(100, Math.max(0, value))
  return (
    <span className="ring" style={{ width: size, height: size }} role="img" aria-label={`${Math.round(pct)}% complete`}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="ring-track" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} stroke={color}
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c}
          transform={`rotate(-90 ${size / 2} ${size / 2})`} className="ring-fill" />
      </svg>
      <span className="ring-label">{label ?? `${Math.round(pct)}%`}</span>
    </span>
  )
}

function Confetti() {
  const pieces = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    left: Math.random() * 100, delay: Math.random() * 0.6,
    color: ['#22d3ee', '#a78bfa', '#f59e0b', '#ec4899', '#34d399'][i % 5],
    rotate: Math.random() * 360,
  })), [])
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <span key={i} style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}s`, transform: `rotate(${p.rotate}deg)` }} />
      ))}
    </div>
  )
}

function ProgressBar({ value, color }) {
  return (
    <div className="bar"><div className="bar-fill" style={{ width: `${Math.min(100, value)}%`, background: color || undefined }} /></div>
  )
}

function HomeView({ state, stats, continueTopic, levelProgress, openTopic, go, phaseUnlocked, earnedBadges, user }) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  // Name from the signed-in account: Google profile name first, then the
  // part of the email before @ (cleaned up), else a generic fallback.
  const rawName = user?.displayName?.trim()
    || user?.email?.split('@')[0]?.replace(/[._-]+/g, ' ').replace(/\d+$/, '').trim()
  const firstName = rawName
    ? rawName.split(/\s+/)[0].replace(/^./, (c) => c.toUpperCase())
    : 'Developer'
  const weekStart = new Date(); weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7))
  const daysThisWeek = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart); d.setDate(d.getDate() + i)
    return state.activity[dateKey(d)] > 0
  }).filter(Boolean).length
  const heatDays = Array.from({ length: 84 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (83 - i))
    const k = dateKey(d)
    return { k, count: state.activity[k] || 0, label: d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) }
  })
  return (
    <>
      <section className="dash-hero">
        <div className="dash-hero-text">
          <h1>{greeting}, {firstName} 👋</h1>
          <p>MERN + TypeScript + Next.js + System Design — one cold-coded topic at a time.
             Tick only what you have coded from a blank file.</p>
          <div className="level-row">
            <span>{stats.level.icon} {stats.level.name}</span>
            <ProgressBar value={levelProgress} />
            <span className="muted">{stats.nextLevel ? `${stats.nextLevel.xp - stats.xp} XP to ${stats.nextLevel.name}` : 'Max level 👑'}</span>
          </div>
          <div className="hero-actions">
            <button className="btn primary big" onClick={() => openTopic(continueTopic.id)}>
              ▶ Continue: {continueTopic.title}
            </button>
            <button className="btn big" onClick={() => go('map')}>🗺️ Quest Map</button>
          </div>
        </div>
        <div className="dash-ring">
          <Ring value={stats.percent} size={132} stroke={11} />
          <span className="muted small">{stats.doneSubs}/{stats.totalSubs} sub-topics</span>
        </div>
      </section>

      <section className="stat-grid">
        <div className="mini-card big"><strong>⚡ {stats.xp} XP</strong><span>{stats.level.icon} {stats.level.name}</span></div>
        <div className="mini-card big"><strong>🔥 {stats.streak} days</strong><span>streak (best {stats.bestStreak})</span></div>
        <div className="mini-card big"><strong>⚔️ {stats.bossesPassed}/{PHASES.length}</strong><span>bosses beaten</span></div>
        <div className="mini-card big"><strong>🎖️ {earnedBadges.length}/{BADGES.length}</strong><span>badges earned</span></div>
        <div className="mini-card big"><strong>🧩 {stats.problemsSolved}</strong><span>problems solved</span></div>
        <div className="mini-card big"><strong>🧠 {stats.quizCorrect}</strong><span>quizzes correct</span></div>
      </section>

      <section className="card">
        <h2>🎯 Weekly goal — study {state.weeklyGoal} days/week</h2>
        <p className="muted">This week: <strong>{daysThisWeek}</strong> day{daysThisWeek === 1 ? '' : 's'} studied
          {daysThisWeek >= state.weeklyGoal ? ' 🎉 goal met' : ''}</p>
        <ProgressBar value={(daysThisWeek / state.weeklyGoal) * 100} />
        <h3 className="heat-title">📈 Activity — last 12 weeks</h3>
        <div className="heatmap" role="img" aria-label="Study activity heatmap">
          {heatDays.map((d) => (
            <span key={d.k} title={`${d.label}: ${d.count} actions`}
              className={`heat ${d.count === 0 ? '' : d.count < 3 ? 'h1' : d.count < 6 ? 'h2' : 'h3'}`} />
          ))}
        </div>
      </section>

      <section className="card">
        <h2>🧭 Your journey</h2>
        <div className="journey">
          {PHASES.map((phase, idx) => {
            const required = phase.topics.filter((t) => !t.optional)
            const total = required.reduce((n, t) => n + t.subs.length, 0)
            const done = required.reduce((n, t) => n + t.subs.filter((_, i) => state.done[`${t.id}:${i}`]).length, 0)
            const pct = total ? Math.round((done / total) * 100) : 0
            return (
              <button key={phase.id} className="journey-row" onClick={() => go('map')}>
                <Ring value={pct} size={44} stroke={5} color={phase.color} label={phaseUnlocked(idx) ? phase.icon : '🔒'} />
                <span className="journey-text"><strong>{phase.title}</strong>
                  <span className="muted small">{phase.weeks} · {pct}% · {phase.topics.length} topics</span></span>
                <span aria-hidden="true">›</span>
              </button>
            )
          })}
        </div>
      </section>
    </>
  )
}

function MapView({ state, stats, search, setSearch, filter, setFilter, openTopic, phaseUnlocked, continueTopic, levelProgress, onBoss, onUnlockAnyway }) {
  const q = search.trim().toLowerCase()
  const matches = (t) => {
    if (filter === 'bookmarked' && !state.bookmarks[t.id]) return false
    if (filter === 'revise' && !state.revise[t.id]) return false
    if (filter === 'incomplete' && stats.topicDone(t.id)) return false
    if (!q) return true
    return (t.title + ' ' + t.what + ' ' + t.subs.join(' ')).toLowerCase().includes(q)
  }
  const searching = q || filter !== 'all'
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>MERN + TypeScript + Next.js, as a quest ⚛️</h1>
          <p>Proper sequence: setup → JavaScript revision from basics → HTML/CSS/Tailwind → React →
             TypeScript → Node + Express APIs → MongoDB/Mongoose → auth & full-stack integration →
             Next.js → testing & deployment → portfolio projects → system design concepts → advanced. Tick sub-topics only
             after coding them cold, solve problems, pass boss fights, earn XP.</p>
          <div className="hero-actions">
            <button className="btn primary big" onClick={() => openTopic(continueTopic.id)}>
              ▶ Continue: {continueTopic.title}
            </button>
            <span className="muted">{stats.percent}% complete · {stats.doneSubs}/{stats.totalSubs} sub-topics</span>
          </div>
          <div className="level-row">
            <span>{stats.level.icon} {stats.level.name}</span>
            <ProgressBar value={levelProgress} />
            <span className="muted">{stats.nextLevel ? `${stats.nextLevel.xp - stats.xp} XP to ${stats.nextLevel.name}` : 'Max level 👑'}</span>
          </div>
        </div>
        <div className="hero-cards">
          <div className="mini-card"><strong>🔥 {stats.streak}</strong><span>day streak</span></div>
          <div className="mini-card"><strong>⚔️ {stats.bossesPassed}/{PHASES.length}</strong><span>bosses beaten</span></div>
          <div className="mini-card"><strong>🧩 {stats.problemsSolved}</strong><span>problems solved</span></div>
          <div className="mini-card"><strong>🧠 {stats.quizCorrect}</strong><span>quizzes correct</span></div>
        </div>
      </section>

      <section className="toolbar">
        <input className="search" type="search" placeholder="🔍 Search topics, e.g. JWT, useEffect, aggregation…"
          value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search topics" />
        <div className="chips">
          {[['all', 'All'], ['incomplete', 'Incomplete'], ['bookmarked', '🔖 Bookmarked'], ['revise', '🔁 Revise later']]
            .map(([f, label]) => (
              <button key={f} className={filter === f ? 'chip active' : 'chip'} onClick={() => setFilter(f)}>{label}</button>
            ))}
        </div>
      </section>

      {PHASES.map((phase, idx) => {
        const unlocked = phaseUnlocked(idx)
        const topics = phase.topics.filter(matches)
        if (searching && topics.length === 0) return null
        const requiredTopics = phase.topics.filter((t) => !t.optional)
        const totalSubs = requiredTopics.reduce((n, t) => n + t.subs.length, 0)
        const doneSubs = requiredTopics.reduce((n, t) => n + t.subs.filter((_, i) => state.done[`${t.id}:${i}`]).length, 0)
        const pct = Math.round((doneSubs / totalSubs) * 100)
        const bossPassed = state.bosses[phase.id]
        return (
          <section key={phase.id} className={`phase ${unlocked ? '' : 'locked'}`} style={{ '--phase': phase.color }}>
            <div className="phase-node" aria-hidden="true">
              <Ring value={pct} size={52} stroke={6} color={phase.color} label={unlocked ? phase.icon : '🔒'} />
            </div>
            <div className="phase-head">
              <div className="phase-title">
                <h2>{phase.title} <span className="muted small">· {phase.weeks}</span></h2>
                <p>{phase.tagline}</p>
                {phase.outcome && <p className="phase-outcome">🎯 Outcome: {phase.outcome}</p>}
                <div className="phase-progress">
                  <ProgressBar value={pct} color={phase.color} />
                  <span className="muted small">{pct}% · {doneSubs}/{totalSubs}</span>
                </div>
              </div>
              <div className="phase-boss">
                {bossPassed
                  ? <span className="boss-done">⚔️ Boss beaten</span>
                  : <button className="btn boss" disabled={!unlocked} onClick={() => onBoss(phase)}>⚔️ Boss Fight</button>}
                {!unlocked && (
                  <>
                    <span className="muted small">Beat the previous boss to unlock</span>
                    <button className="link-btn" onClick={() => onUnlockAnyway(phase.id)}>Unlock anyway</button>
                  </>
                )}
              </div>
            </div>
            <div className="topic-grid">
              {topics.map((t) => {
                const done = t.subs.filter((_, i) => state.done[`${t.id}:${i}`]).length
                const complete = done === t.subs.length
                return (
                  <button key={t.id} className={`topic-card ${complete ? 'complete' : ''}`}
                    disabled={!unlocked} onClick={() => openTopic(t.id)}>
                    <span className="topic-top">
                      <span className="badge-level">{t.level}</span>
                      {t.optional && <span className="badge-optional">Optional · choose one path</span>}
                      <span className="muted small">⏱ {t.mins} min</span>
                      {state.bookmarks[t.id] && <span>🔖</span>}
                      {state.revise[t.id] && <span>🔁</span>}
                      {complete && <span className="check">✔</span>}
                    </span>
                    <span className="topic-title-row">
                      <strong>{t.title}</strong>
                      <Ring value={(done / t.subs.length) * 100} size={38} stroke={4} color={phase.color}
                        label={complete ? '✔' : `${done}/${t.subs.length}`} />
                    </span>
                    <span className="topic-what">{t.what}</span>
                    <ProgressBar value={(done / t.subs.length) * 100} color={phase.color} />
                    <span className="muted small">{done}/{t.subs.length} sub-topics · {t.problems.length} problems</span>
                  </button>
                )
              })}
            </div>
          </section>
        )
      })}
      {searching && ALL_TOPICS.filter(matches).length === 0 && (
        <p className="empty">No topics match. Try another search or clear the filter.</p>
      )}
    </>
  )
}

function BossModal({ phase, onClose, onPass }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const score = phase.boss.filter((q, i) => answers[i] === q.answer).length
  const passed = score >= 2
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <h2>⚔️ Boss Fight — {phase.title}</h2>
        <p className="muted">Answer at least 2 of 3 correctly to unlock the next phase. +{XP.boss} XP.</p>
        {phase.boss.map((q, qi) => (
          <div key={qi} className="quiz-q">
            <p><strong>{qi + 1}. {q.q}</strong></p>
            <div className="options">
              {q.options.map((opt, oi) => {
                let cls = 'option'
                if (answers[qi] === oi) cls += ' selected'
                if (submitted && oi === q.answer) cls += ' correct'
                if (submitted && answers[qi] === oi && oi !== q.answer) cls += ' wrong'
                return (
                  <button key={oi} className={cls} disabled={submitted}
                    onClick={() => setAnswers({ ...answers, [qi]: oi })}>{opt}</button>
                )
              })}
            </div>
            {submitted && <p className="explain">💡 {q.explain}</p>}
          </div>
        ))}
        {!submitted ? (
          <div className="modal-actions">
            <button className="btn" onClick={onClose}>Retreat</button>
            <button className="btn primary" disabled={Object.keys(answers).length < phase.boss.length}
              onClick={() => setSubmitted(true)}>Submit answers</button>
          </div>
        ) : (
          <div className="modal-actions">
            <span className={passed ? 'pass' : 'fail'}>{passed ? `🎉 ${score}/3 — Boss defeated!` : `${score}/3 — Revise and retry. You got this.`}</span>
            {passed
              ? <button className="btn primary" onClick={onPass}>Claim +{XP.boss} XP</button>
              : <button className="btn primary" onClick={() => { setAnswers({}); setSubmitted(false) }}>Try again</button>}
            <button className="btn" onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}

function TopicView({ topic, state, update, openTopic, go, setToast }) {
  const idx = ALL_TOPICS.findIndex((t) => t.id === topic.id)
  const prev = ALL_TOPICS[idx - 1]
  const next = ALL_TOPICS[idx + 1]
  const [revealed, setRevealed] = useState({})
  const [quizPick, setQuizPick] = useState(null)
  const [showAnswers, setShowAnswers] = useState(false)
  const doneCount = topic.subs.filter((_, i) => state.done[`${topic.id}:${i}`]).length
  const quizDone = state.quiz[topic.id]

  const toggleSub = (i) => {
    const key = `${topic.id}:${i}`
    const turningOn = !state.done[key]
    update((s) => ({ ...s, done: { ...s.done, [key]: turningOn } }), turningOn)
  }
  const copyCode = async () => {
    try { await navigator.clipboard.writeText(topic.code); setToast('📋 Code copied') }
    catch { setToast('Copy failed — select the code manually') }
  }
  const pickQuiz = (oi) => {
    setQuizPick(oi)
    if (oi === topic.quiz.answer && !quizDone) {
      update((s) => ({ ...s, quiz: { ...s.quiz, [topic.id]: true } }), true)
      setToast(`🧠 Correct! +${XP.quiz} XP`)
    }
  }

  return (
    <article className="topic-page">
      <button className="link-btn" onClick={() => go('map')}>← Back to Quest Map</button>
      <div className="topic-head" style={{ '--phase': topic.phase.color }}>
        <span className="badge-level">{topic.phase.title}</span>
        <h1>{topic.title}</h1>
        <p className="muted">{topic.level} · ⏱ about {topic.mins} min · {doneCount}/{topic.subs.length} sub-topics done</p>
        {topic.optional && <p className="optional-note">🧭 Optional either/or path — complete ONE of the two state-management paths. Skipping the other does not block phase completion, boss fights or 100% progress.</p>}
        <ProgressBar value={(doneCount / topic.subs.length) * 100} color={topic.phase.color} />
        <div className="topic-actions">
          <button className={state.bookmarks[topic.id] ? 'chip active' : 'chip'}
            onClick={() => update((s) => ({ ...s, bookmarks: { ...s.bookmarks, [topic.id]: !s.bookmarks[topic.id] } }))}>
            🔖 {state.bookmarks[topic.id] ? 'Bookmarked' : 'Bookmark'}</button>
          <button className={state.revise[topic.id] ? 'chip active' : 'chip'}
            onClick={() => update((s) => ({ ...s, revise: { ...s.revise, [topic.id]: !s.revise[topic.id] } }))}>
            🔁 {state.revise[topic.id] ? 'Marked for revision' : 'Revise later'}</button>
        </div>
      </div>

      <section className="card">
        <h2>🎯 What it is</h2>
        <p>{topic.overview || topic.what}</p>
        <h3>Why it matters</h3>
        <p>{topic.why}</p>
        {topic.usedIn && (<><h3>Where you will use it</h3><p>{topic.usedIn}</p></>)}
        <h3>Prerequisite</h3>
        <p>{prev ? <>Finish <strong>{prev.title}</strong> first — this topic builds directly on it.</> : 'This is the starting point. No prerequisite.'}</p>
      </section>

      <section className="card">
        <h2>✅ Sub-topics checklist <span className="muted small">(+{XP.sub} XP each — tick only after coding it)</span></h2>
        <ul className="checklist">
          {topic.subs.map((sub, i) => {
            const key = `${topic.id}:${i}`
            return (
              <li key={i}>
                <label>
                  <input type="checkbox" checked={!!state.done[key]} onChange={() => toggleSub(i)} />
                  <span className={state.done[key] ? 'done-text' : ''}>{sub}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="card">
        <h2>🧩 Detailed explanation of key concepts</h2>
        <dl className="concepts">
          {topic.concepts.map(([name, desc]) => (
            <div key={name}><dt>{name}</dt><dd>{desc}</dd></div>
          ))}
        </dl>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>💻 Code example</h2>
          <button className="btn small" onClick={copyCode}>📋 Copy</button>
        </div>
        <pre className="code"><code>{topic.code}</code></pre>
        <p className="muted small">Type it yourself in your IDE — do not just paste. Then change one thing and predict the result before running.</p>
      </section>

      <section className="card warn">
        <h2>⚠️ Common mistakes</h2>
        <ul>{topic.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      </section>

      <section className="card">
        <h2>🏋️ Practice task</h2>
        <p>{topic.task}</p>
      </section>

      <section className="card">
        <h2>🧩 Practice problems <span className="muted small">try first, then reveal (+{XP.problem} XP each)</span></h2>
        {topic.problems.map((p, i) => {
          const key = `${topic.id}:p${i}`
          return (
            <div key={i} className="problem">
              <p><span className={`diff ${p.level.toLowerCase()}`}>{p.level}</span> {p.q}</p>
              <div className="problem-actions">
                <button className="btn small" onClick={() => setRevealed({ ...revealed, [i]: !revealed[i] })}>
                  {revealed[i] ? 'Hide solution' : '👀 Reveal solution'}</button>
                <label className="solved-check">
                  <input type="checkbox" checked={!!state.solved[key]}
                    onChange={() => {
                      const on = !state.solved[key]
                      update((s) => ({ ...s, solved: { ...s.solved, [key]: on } }), on)
                    }} />
                  I solved it
                </label>
              </div>
              {revealed[i] && <pre className="code solution"><code>{p.solution}</code></pre>}
            </div>
          )
        })}
      </section>

      <section className="card">
        <h2>🧠 Quick quiz {quizDone && <span className="pass">✔ +{XP.quiz} XP earned</span>}</h2>
        <p><strong>{topic.quiz.q}</strong></p>
        <div className="options">
          {topic.quiz.options.map((opt, oi) => {
            let cls = 'option'
            if (quizPick === oi) cls += oi === topic.quiz.answer ? ' correct' : ' wrong'
            if (quizDone && oi === topic.quiz.answer) cls += ' correct'
            return <button key={oi} className={cls} onClick={() => pickQuiz(oi)}>{opt}</button>
          })}
        </div>
        {(quizPick !== null || quizDone) && <p className="explain">💡 {topic.quiz.explain}</p>}
      </section>

      {topic.interview.length > 0 && (
        <section className="card">
          <div className="card-head">
            <h2>🎤 Interview questions</h2>
            <button className="btn small" onClick={() => setShowAnswers(!showAnswers)}>
              {showAnswers ? 'Hide answers' : 'Show answers'}</button>
          </div>
          <p className="muted small">Answer out loud first, in your own words. Then compare.</p>
          {topic.interview.map(([q, a]) => (
            <div key={q} className="qa">
              <p><strong>Q: {q}</strong></p>
              {showAnswers && <p className="answer">A: {a}</p>}
            </div>
          ))}
        </section>
      )}

      <section className="card">
        <h2>📚 Resources</h2>
        <ul className="resources">
          {topic.resources.map(([label, url]) => (
            <li key={url}><a href={url} target="_blank" rel="noreferrer">{label} ↗</a></li>
          ))}
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer">MDN JavaScript Guide (official reference) ↗</a></li>
          <li><a href="https://react.dev/learn" target="_blank" rel="noreferrer">react.dev — Learn React (official) ↗</a></li>
          <li><a href="https://nextjs.org/docs" target="_blank" rel="noreferrer">Next.js Docs (official) ↗</a></li>
        </ul>
        <p className="muted small">One main source at a time. Finish topics here; use videos to unstick, not to binge.</p>
      </section>

      <section className="card">
        <h2>🏁 Completion criteria</h2>
        <p className="muted">You have actually learned this topic when you can do all of these without looking:</p>
        <ul>
          <li>Explain what it is and why it exists, out loud, in your own words</li>
          <li>Write the code example from a blank file and make it run</li>
          <li>Complete the practice task and solve the practice problems</li>
          <li>Answer the quiz and interview questions correctly</li>
          <li>Say where this topic is used in a real MERN / Next.js project</li>
          {topic.done && <li><strong>This topic specifically:</strong> {topic.done}</li>}
        </ul>
      </section>

      <section className="card">
        <h2>📝 My notes</h2>
        <textarea className="notes" rows={5} placeholder="Write what confused you, the fix, and one line you will remember in the interview…"
          value={state.notes[topic.id] || ''}
          onChange={(e) => update((s) => ({ ...s, notes: { ...s.notes, [topic.id]: e.target.value } }))} />
        <p className="muted small">Saved automatically in your browser.</p>
      </section>

      <nav className="topic-nav">
        {prev ? <button className="btn" onClick={() => openTopic(prev.id)}>← {prev.title}</button> : <span />}
        {next && <button className="btn primary" onClick={() => openTopic(next.id)}>Next: {next.title} →</button>}
      </nav>
    </article>
  )
}

function ProjectsView() {
  const [open, setOpen] = useState(PROJECTS[0].id)
  return (
    <>
      <h1 className="page-title">🏗️ Portfolio Projects</h1>
      <p className="muted page-sub">Build these in order. Each one becomes GitHub proof + interview talking points. README with endpoints, screenshots and a live link is part of the project.</p>
      {PROJECTS.map((p) => (
        <section key={p.id} className="card project">
          <button className="project-head" onClick={() => setOpen(open === p.id ? null : p.id)}>
            <span className="project-icon">{p.icon}</span>
            <span className="project-title"><strong>{p.title}</strong>
              <span className="muted small">{p.phase} · {p.level}</span></span>
            <span>{open === p.id ? '▾' : '▸'}</span>
          </button>
          {open === p.id && (
            <div className="project-body">
              <p>{p.goal}</p>
              <h3>Features</h3>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <h3>Build steps (solution outline)</h3>
              <ol>{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              <h3>Stretch goals</h3>
              <ul>{p.stretch.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          )}
        </section>
      ))}
    </>
  )
}

function ErrorsView() {
  const [q, setQ] = useState('')
  const list = ERRORS.filter((e) => (e.name + e.cause + e.fix).toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <h1 className="page-title">🛠️ Common Errors & Fixes</h1>
      <p className="muted page-sub">When stuck, search the exception name here before panic-googling. Reading the first line of the error and the first line pointing at YOUR file solves half of all errors.</p>
      <input className="search" type="search" placeholder="🔍 Search error, e.g. CORS, undefined, hydration, 401…"
        value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search errors" />
      <div className="error-grid">
        {list.map((e) => (
          <section key={e.name} className="card error-card">
            <h2>{e.name}</h2>
            <p><strong>Why:</strong> {e.cause}</p>
            <p><strong>Fix:</strong> {e.fix}</p>
          </section>
        ))}
      </div>
      {list.length === 0 && <p className="empty">No match. Read the error top-down: error name → first line with your file name → check that line and the value it received.</p>}
    </>
  )
}

function CheatsView() {
  return (
    <>
      <h1 className="page-title">📋 Cheat Sheets</h1>
      <p className="muted page-sub">Quick revision before interviews. Understanding beats memorizing — each row links back to a topic on the map.</p>
      <div className="cheat-grid">
        {CHEATS.map((c) => (
          <section key={c.title} className="card cheat">
            <h2>{c.title}</h2>
            <div className="table-wrap">
              <table>
                <tbody>
                  {c.rows.map(([a, b]) => (
                    <tr key={a}><td><code>{a}</code></td><td>{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

function ScheduleView() {
  return (
    <>
      <h1 className="page-title">📅 14-Week Plan</h1>
      <p className="muted page-sub">About 2–3 focused hours a day, 5–6 days a week. MERN is your first job track,
        so this gets your best hours; Java/Spring Boot runs small in parallel. Small daily progress beats
        weekend marathons. If a week slips, shift the plan; never stack missed work.</p>
      <div className="schedule">
        {SCHEDULE.map((w) => (
          <section key={w.week} className="card week">
            <div className="week-num">W{w.week}</div>
            <div>
              <h2>{w.title}</h2>
              <p className="muted">{w.focus}</p>
              <p>🎯 {w.outcome}</p>
            </div>
          </section>
        ))}
      </div>
      <section className="card">
        <h2>Daily loop (works for every topic)</h2>
        <ol>
          <li>Open the topic here; read What/Why (5 min).</li>
          <li>Watch/read one resource for the sub-topic — then close it.</li>
          <li>Code it cold in VS Code from a blank file. Struggle 10 minutes before looking.</li>
          <li>Tick the sub-topic only after it runs. Write one note line.</li>
          <li>Solve the practice problem, take the quiz, commit to GitHub.</li>
        </ol>
      </section>
    </>
  )
}

function StatsView({ state, stats, earnedBadges, update, exportProgress, fileRef, importProgress, setToast, user, syncStatus, onSignIn, onSignOut }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const emailAuth = async (mode) => {
    try {
      if (mode === 'up') await createAccountWithEmail(email, password)
      else await signInWithEmail(email, password)
      setPassword('')
    } catch (e) { setToast(`⚠️ ${e.code || 'Email sign-in failed'}`) }
  }
  const today = dateKey()
  const heatDays = Array.from({ length: 84 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (83 - i))
    const k = dateKey(d)
    return { k, count: state.activity[k] || 0, label: d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) }
  })
  const weekStart = new Date(); weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7))
  const daysThisWeek = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart); d.setDate(d.getDate() + i)
    return state.activity[dateKey(d)] > 0
  }).filter(Boolean).length
  const totalStudy = Object.values(state.studyMins).reduce((a, b) => a + b, 0)
  const addStudy = (mins) => {
    update((s) => ({
      ...s,
      studyMins: { ...s.studyMins, [today]: (s.studyMins[today] || 0) + mins },
      activity: { ...s.activity, [today]: (s.activity[today] || 0) + 1 },
    }))
    setToast(`⏱️ Logged ${mins} min of study`)
  }
  return (
    <>
      <h1 className="page-title">🏆 Stats & Badges</h1>
      <div className="stat-grid">
        <div className="mini-card big"><strong>{stats.level.icon} {stats.level.name}</strong><span>current level</span></div>
        <div className="mini-card big"><strong>⚡ {stats.xp} / {TOTAL_XP}</strong><span>XP ({stats.percent}%)</span></div>
        <div className="mini-card big"><strong>🔥 {stats.streak} days</strong><span>streak (best {stats.bestStreak})</span></div>
        <div className="mini-card big"><strong>⏱️ {Math.floor(totalStudy / 60)}h {totalStudy % 60}m</strong><span>study logged</span></div>
        <div className="mini-card big"><strong>✅ {stats.doneSubs}/{stats.totalSubs}</strong><span>sub-topics</span></div>
        <div className="mini-card big"><strong>⚔️ {stats.bossesPassed}/{PHASES.length}</strong><span>bosses beaten</span></div>
      </div>

      <section className="card">
        <h2>📈 Activity — last 12 weeks</h2>
        <div className="heatmap" role="img" aria-label="Study activity heatmap">
          {heatDays.map((d) => (
            <span key={d.k} title={`${d.label}: ${d.count} actions`}
              className={`heat ${d.count === 0 ? '' : d.count < 3 ? 'h1' : d.count < 6 ? 'h2' : 'h3'}`} />
          ))}
        </div>
        <div className="study-row">
          <span>Log study time today ({state.studyMins[today] || 0} min so far):</span>
          {[15, 30, 60, 120].map((m) => (
            <button key={m} className="btn small" onClick={() => addStudy(m)}>+{m}m</button>
          ))}
        </div>
        <div className="study-row">
          <span>Weekly goal: study <strong>{state.weeklyGoal}</strong> days/week — this week: <strong>{daysThisWeek}</strong> {daysThisWeek >= state.weeklyGoal ? '🎉 goal met' : ''}</span>
          <button className="btn small" onClick={() => update((s) => ({ ...s, weeklyGoal: Math.max(1, s.weeklyGoal - 1) }))}>−</button>
          <button className="btn small" onClick={() => update((s) => ({ ...s, weeklyGoal: Math.min(7, s.weeklyGoal + 1) }))}>+</button>
        </div>
        <ProgressBar value={(daysThisWeek / state.weeklyGoal) * 100} />
      </section>

      <section className="card">
        <h2>🎖️ Badges ({earnedBadges.length}/{BADGES.length})</h2>
        <div className="badge-grid">
          {BADGES.map((b) => {
            const earned = earnedBadges.some((x) => x.id === b.id)
            return (
              <div key={b.id} className={`badge-card ${earned ? 'earned' : 'locked-badge'}`}>
                <span className="badge-icon">{earned ? b.icon : '🔒'}</span>
                <strong>{b.name}</strong>
                <span className="muted small">{b.desc}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="card">
        <h2>☁️ Cloud sync & your progress data</h2>
        {!firebaseConfigured && (
          <p className="optional-note">💾 <strong>Local only — add Firebase config to sync</strong> across laptop and phone.
            Steps are in the README (free Firebase project + env vars). Until then, progress lives in this browser only.</p>
        )}
        {firebaseConfigured && !user && (
          <>
            <p className="muted">Sign in once and your progress syncs live between laptop and phone.
              First sign-in uploads this device's progress — it never wipes it.</p>
            <div className="data-actions">
              <button className="btn primary" onClick={onSignIn}>Sign in with Google</button>
            </div>
            <div className="email-auth">
              <input type="email" placeholder="Email (fallback)" value={email} autoComplete="email"
                onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
              <input type="password" placeholder="Password" value={password} autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)} aria-label="Password" />
              <button className="btn" onClick={() => emailAuth('in')}>Email sign-in</button>
              <button className="btn" onClick={() => emailAuth('up')}>Create account</button>
            </div>
          </>
        )}
        {firebaseConfigured && user && (
          <p className="muted">Signed in as <strong>{user.email || user.displayName || 'your account'}</strong> ·{' '}
            {{ synced: '☁️ Synced ✓', syncing: '☁️ Syncing…', offline: '📴 Offline — will sync when back online', error: '⚠️ Sync error — check connection/rules' }[syncStatus] || '☁️ Synced ✓'}
            {' '}· <button className="link-btn" onClick={onSignOut}>Sign out</button> (local copy stays on this device)</p>
        )}
        <p className="muted">Progress is cached instantly in this browser (localStorage) and, when signed in,
          synced to your private Firestore document. Export a JSON backup regularly — Import restores everything.</p>
        <div className="data-actions">
          <button className="btn primary" onClick={exportProgress}>⬇️ Export progress JSON</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>⬆️ Import progress</button>
          <input ref={fileRef} type="file" accept="application/json" hidden
            onChange={(e) => e.target.files[0] && importProgress(e.target.files[0])} />
          <button className="btn danger" onClick={() => {
            if (window.confirm('Reset ALL progress? Export first if unsure.')) {
              update(() => emptyState()); setToast('Progress reset')
            }
          }}>Reset all</button>
        </div>
      </section>
    </>
  )
}
