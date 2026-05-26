import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Shield,
  Radio,
  Binary,
  Eye,
  BookOpen,
  Settings,
  Heart,
  Clock,
  ChevronLeft,
  ChevronRight,
  Zap,
  X,
  Crosshair,
  Ghost,
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';

const NAV_ITEMS = [
  {
    section: 'Payloads',
    items: [
      { path: '/', icon: Terminal, label: 'Reverse Shells', description: '60+ shells' },
      { path: '/bind-shells', icon: Shield, label: 'Bind Shells', description: '9 bind shells' },
      { path: '/msfvenom', icon: Crosshair, label: 'MSFVenom', description: '22 payloads' },
      { path: '/hoaxshell', icon: Ghost, label: 'HoaxShell', description: '3 payloads' },
    ],
  },
  {
    section: 'Listeners',
    items: [
      { path: '/listeners', icon: Radio, label: 'Listeners', description: '10 listeners' },
    ],
  },
  {
    section: 'Tools',
    items: [
      { path: '/encoders', icon: Binary, label: 'Encoders', description: '8 encoders' },
      { path: '/obfuscators', icon: Eye, label: 'Obfuscators', badge: 'Soon' },
    ],
  },
  {
    section: 'Reference',
    items: [
      { path: '/cheatsheets', icon: BookOpen, label: 'Cheat Sheets', description: '6 sheets' },
    ],
  },
  {
    section: 'Personal',
    items: [
      { path: '/favorites', icon: Heart, label: 'Favorites' },
      { path: '/recent', icon: Clock, label: 'Recent' },
    ],
  },
];

export default function Sidebar() {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen);
  const mobileSidebarOpen = useAppStore((s) => s.mobileSidebarOpen);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const closeMobileSidebar = useAppStore((s) => s.closeMobileSidebar);
  const favorites = useAppStore((s) => s.favorites);
  const location = useLocation();

  const sidebarBg = 'var(--bg-secondary)';
  const borderColor = 'var(--border-primary)';

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor }}>
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
          <Zap size={18} className="text-white" />
        </div>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="overflow-hidden"
          >
            <h1 className="text-base font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Payload<span className="text-cyan-400">Labs</span>
            </h1>
            <p className="text-[10px] font-mono" style={{ color: 'var(--text-dim)' }}>
              v1.0 — Offensive Toolkit
            </p>
          </motion.div>
        )}

        {/* Mobile close button */}
        <button
          onClick={closeMobileSidebar}
          className="ml-auto p-1.5 lg:hidden"
          style={{ color: 'var(--text-muted)' }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-5">
        {NAV_ITEMS.map((section) => (
          <div key={section.section}>
            {sidebarOpen && (
              <div className="px-3 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--text-faint)' }}>
                  {section.section}
                </span>
              </div>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMobileSidebar}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group border"
                    style={{
                      background: isActive ? 'var(--accent-soft)' : 'transparent',
                      color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                      borderColor: isActive ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'var(--bg-card-hover)';
                        e.currentTarget.style.color = 'var(--text-primary)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--text-muted)';
                      }
                    }}
                  >
                    <Icon
                      size={18}
                      className="flex-shrink-0 transition-colors"
                      style={{ color: isActive ? 'var(--accent)' : 'var(--text-dim)' }}
                    />
                    {sidebarOpen && (
                      <>
                        <div className="flex-1 min-w-0">
                          <div className="truncate">{item.label}</div>
                          {item.description && (
                            <div className="text-[10px] truncate" style={{ color: 'var(--text-faint)' }}>
                              {item.description}
                            </div>
                          )}
                        </div>
                        {item.badge && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ color: 'var(--text-dim)', background: 'var(--bg-badge)' }}>
                            {item.badge}
                          </span>
                        )}
                        {item.path === '/favorites' &&
                          favorites.length > 0 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ color: 'var(--accent)', background: 'var(--accent-soft)' }}>
                              {favorites.length}
                            </span>
                          )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Settings at bottom */}
      <div className="border-t p-2" style={{ borderColor }}>
        <NavLink
          to="/settings"
          onClick={closeMobileSidebar}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200"
          style={({ isActive }) => ({
            background: isActive ? 'var(--bg-card-hover)' : 'transparent',
            color: isActive ? 'var(--text-primary)' : 'var(--text-dim)',
          })}
        >
          <Settings size={18} />
          {sidebarOpen && <span>Settings</span>}
        </NavLink>
      </div>

      {/* Collapse toggle - desktop only */}
      <button
        onClick={toggleSidebar}
        className="hidden lg:flex items-center justify-center py-3 border-t transition-colors"
        style={{ borderColor, color: 'var(--text-dim)' }}
      >
        {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 64 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col fixed left-0 top-0 h-screen border-r z-30"
        style={{ background: sidebarBg, borderColor }}
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 backdrop-blur-sm z-40 lg:hidden"
              style={{ background: 'var(--bg-overlay)' }}
              onClick={closeMobileSidebar}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 w-[260px] h-screen border-r z-50 lg:hidden"
              style={{ background: sidebarBg, borderColor }}
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
