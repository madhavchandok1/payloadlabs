import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Monitor, Code } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import PageHero from '../components/common/PageHero';

export default function Settings() {
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  const settingGroups = [
    {
      title: 'Appearance',
      icon: Monitor,
      settings: [
        {
          key: 'theme',
          label: 'Theme',
          description: 'Switch between dark and light mode',
          type: 'theme-toggle',
        },
        {
          key: 'syntaxHighlighting',
          label: 'Syntax Highlighting',
          description: 'Use Monaco Editor for payload display',
          type: 'toggle',
        },
        {
          key: 'showDescriptions',
          label: 'Show Descriptions',
          description: 'Display payload descriptions in card view',
          type: 'toggle',
        },
      ],
    },
    {
      title: 'Behavior',
      icon: Code,
      settings: [
        {
          key: 'autoCopy',
          label: 'Auto Copy on Click',
          description: 'Automatically copy payload when card is expanded',
          type: 'toggle',
        },
      ],
    },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHero
        icon={SettingsIcon}
        title="Settings"
        subtitle="Customize your experience"
        gradient="from-gray-500 to-slate-500"
        glowColor="rgba(107, 114, 128, 0.1)"
      />

      {settingGroups.map((group, groupIndex) => {
        const GroupIcon = group.icon;
        return (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 }}
            className="rounded-xl border overflow-hidden"
            style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-card)' }}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: 'var(--bg-card-hover)', borderColor: 'var(--border-primary)' }}>
              <GroupIcon size={15} style={{ color: 'var(--text-muted)' }} />
              <h2 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{group.title}</h2>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border-primary)' }}>
              {group.settings.map((setting) => (
                <div
                  key={setting.key}
                  className="flex items-center justify-between px-4 py-4"
                >
                  <div className="flex-1 mr-4">
                    <h3 className="text-sm" style={{ color: 'var(--text-primary)' }}>{setting.label}</h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{setting.description}</p>
                  </div>
                  {setting.type === 'toggle' && (
                    <button
                      onClick={() => updateSettings({ [setting.key]: !settings[setting.key] })}
                      className="relative w-11 h-6 rounded-full transition-colors duration-200"
                      style={{ background: settings[setting.key] ? 'var(--accent)' : 'var(--bg-badge)' }}
                    >
                      <motion.div
                        animate={{ x: settings[setting.key] ? 20 : 2 }}
                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                      />
                    </button>
                  )}
                  {setting.type === 'theme-toggle' && (
                    <button
                      onClick={toggleTheme}
                      className="relative w-11 h-6 rounded-full transition-colors duration-200"
                      style={{ background: theme === 'light' ? 'var(--accent)' : 'var(--bg-badge)' }}
                    >
                      <motion.div
                        animate={{ x: theme === 'light' ? 20 : 2 }}
                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                      />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border p-4"
        style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-card)' }}
      >
        <h3 className="text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>About PayloadLabs</h3>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-dim)' }}>
          PayloadLabs is an offensive security payload generation platform for
          pentesters, bug bounty hunters, CTF players, and security researchers.
          All payloads are generated client-side and never leave your browser.
        </p>
        <div className="mt-3 flex items-center gap-2">
          {['v1.0.0', 'React', 'Client-side only'].map((tag) => (
            <span key={tag} className="text-[10px] px-2 py-0.5 rounded font-mono" style={{ color: 'var(--text-faint)', background: 'var(--bg-badge)' }}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
