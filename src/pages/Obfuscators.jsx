import { motion } from 'framer-motion';
import { Eye, Construction } from 'lucide-react';
import PageHero from '../components/common/PageHero';

export default function Obfuscators() {
  return (
    <div className="space-y-6 max-w-4xl">
      <PageHero
        icon={Eye}
        title="Obfuscators"
        subtitle="Coming soon"
        gradient="from-pink-500 to-rose-500"
        glowColor="rgba(236, 72, 153, 0.1)"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-16 h-16 rounded-2xl border flex items-center justify-center mb-4" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-secondary)' }}>
          <Construction size={28} style={{ color: 'var(--text-dim)' }} />
        </div>
        <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Under Development</h3>
        <p className="text-sm max-w-md" style={{ color: 'var(--text-dim)' }}>
          Payload obfuscation tools are currently being built. This will include
          string manipulation, variable renaming, encoding chains, and more.
        </p>
        <div className="mt-6 flex gap-2 flex-wrap justify-center">
          {['String Replace', 'Variable Rename', 'Encoding Chains', 'Whitespace Tricks'].map(
            (feature) => (
              <span
                key={feature}
                className="text-[10px] px-2.5 py-1 rounded-full border"
                style={{ color: 'var(--text-dim)', background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
              >
                {feature}
              </span>
            )
          )}
        </div>
      </motion.div>
    </div>
  );
}
