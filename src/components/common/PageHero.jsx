export default function PageHero({
  icon: Icon,
  title,
  subtitle,
  gradient = 'from-cyan-500 to-emerald-500',
  glowColor = 'rgba(6, 182, 212, 0.1)',
  children,
}) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-6"
      style={{
        borderColor: 'var(--border-primary)',
        background: 'var(--bg-card)',
      }}
    >
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
        style={{ background: glowColor }}
      />
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
            <Icon size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
