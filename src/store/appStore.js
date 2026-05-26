import { create } from 'zustand';

const STORAGE_KEYS = {
  FAVORITES: 'payloadlabs_favorites',
  RECENT: 'payloadlabs_recent',
  SETTINGS: 'payloadlabs_settings',
  LAST_IP: 'payloadlabs_last_ip',
  LAST_PORT: 'payloadlabs_last_port',
  THEME: 'payloadlabs_theme',
};

function loadFromStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable
  }
}

// Initialize theme on body
function applyTheme(theme) {
  if (typeof document !== 'undefined') {
    document.body.classList.toggle('light', theme === 'light');
  }
}

// Apply saved theme immediately
const savedTheme = loadFromStorage(STORAGE_KEYS.THEME, 'dark');
applyTheme(savedTheme);

export const useAppStore = create((set, get) => ({
  // Theme
  theme: savedTheme,

  // Connection settings
  ip: loadFromStorage(STORAGE_KEYS.LAST_IP, '10.10.10.1'),
  port: loadFromStorage(STORAGE_KEYS.LAST_PORT, '4444'),

  // Favorites
  favorites: loadFromStorage(STORAGE_KEYS.FAVORITES, []),

  // Recent payloads
  recentPayloads: loadFromStorage(STORAGE_KEYS.RECENT, []),

  // UI state
  sidebarOpen: true,
  mobileSidebarOpen: false,
  activeCategory: 'reverse_shell',

  // Settings
  settings: loadFromStorage(STORAGE_KEYS.SETTINGS, {
    syntaxHighlighting: true,
    autoCopy: false,
    showDescriptions: true,
    compactMode: false,
  }),

  // Search
  searchQuery: '',

  // Actions
  setIP: (ip) => {
    set({ ip });
    saveToStorage(STORAGE_KEYS.LAST_IP, ip);
  },

  setPort: (port) => {
    set({ port });
    saveToStorage(STORAGE_KEYS.LAST_PORT, port);
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  setActiveCategory: (category) => set({ activeCategory: category }),

  toggleTheme: () => {
    const { theme } = get();
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    set({ theme: newTheme });
    saveToStorage(STORAGE_KEYS.THEME, newTheme);
  },

  setTheme: (theme) => {
    applyTheme(theme);
    set({ theme });
    saveToStorage(STORAGE_KEYS.THEME, theme);
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  toggleMobileSidebar: () =>
    set((state) => ({ mobileSidebarOpen: !state.mobileSidebarOpen })),

  closeMobileSidebar: () => set({ mobileSidebarOpen: false }),

  // Favorites management
  toggleFavorite: (payloadId) => {
    const { favorites } = get();
    const newFavorites = favorites.includes(payloadId)
      ? favorites.filter((id) => id !== payloadId)
      : [...favorites, payloadId];
    set({ favorites: newFavorites });
    saveToStorage(STORAGE_KEYS.FAVORITES, newFavorites);
  },

  isFavorite: (payloadId) => get().favorites.includes(payloadId),

  // Recent payloads management
  addRecentPayload: (payload) => {
    const { recentPayloads } = get();
    const filtered = recentPayloads.filter((p) => p.id !== payload.id);
    const newRecent = [
      {
        ...payload,
        timestamp: Date.now(),
      },
      ...filtered,
    ].slice(0, 20);
    set({ recentPayloads: newRecent });
    saveToStorage(STORAGE_KEYS.RECENT, newRecent);
  },

  clearRecentPayloads: () => {
    set({ recentPayloads: [] });
    saveToStorage(STORAGE_KEYS.RECENT, []);
  },

  // Settings management
  updateSettings: (newSettings) => {
    const { settings } = get();
    const merged = { ...settings, ...newSettings };
    set({ settings: merged });
    saveToStorage(STORAGE_KEYS.SETTINGS, merged);
  },
}));
