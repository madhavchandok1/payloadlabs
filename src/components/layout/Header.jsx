import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, ExternalLink } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import SearchBar from '../common/SearchBar';
import ThemeToggle from '../common/ThemeToggle';

const PAGE_TITLES = {
  '/': 'Reverse Shell Generator',
  '/bind-shells': 'Bind Shell Generator',
  '/msfvenom': 'MSFVenom Payloads',
  '/hoaxshell': 'HoaxShell',
  '/listeners': 'Listener Generator',
  '/encoders': 'Payload Encoders',
  '/obfuscators': 'Obfuscators',
  '/cheatsheets': 'Cheat Sheets',
  '/favorites': 'Favorites',
  '/recent': 'Recent Payloads',
  '/settings': 'Settings',
};

export default function Header() {
  const location = useLocation();
  const toggleMobileSidebar = useAppStore((s) => s.toggleMobileSidebar);
  const searchQuery = useAppStore((s) => s.searchQuery);
  const setSearchQuery = useAppStore((s) => s.setSearchQuery);

  const title = PAGE_TITLES[location.pathname] || 'PayloadLabs';

  return (
    <header className="sticky top-0 z-20 backdrop-blur-xl border-b" style={{ background: 'color-mix(in srgb, var(--bg-secondary) 80%, transparent)', borderColor: 'var(--border-primary)' }}>
      <div className="flex items-center justify-between px-4 lg:px-6 h-14">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMobileSidebar}
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <Menu size={20} />
          </button>
          <div>
            <motion.h2
              key={title}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </motion.h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block w-64">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Quick search..."
            />
          </div>
          <ThemeToggle />
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}
