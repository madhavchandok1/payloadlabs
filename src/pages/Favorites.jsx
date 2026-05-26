import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { allPayloads } from '../data/payloads';
import { listenerPayloads } from '../data/listeners';
import PayloadCard from '../components/common/PayloadCard';
import PageHero from '../components/common/PageHero';

const allItems = [...allPayloads, ...listenerPayloads];

export default function Favorites() {
  const favorites = useAppStore((s) => s.favorites);
  const favoritePayloads = allItems.filter((p) => favorites.includes(p.id));

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHero
        icon={Heart}
        title="Favorites"
        subtitle={`${favoritePayloads.length} saved payloads`}
        gradient="from-red-500 to-pink-500"
        glowColor="rgba(239, 68, 68, 0.1)"
      />

      {favoritePayloads.length > 0 ? (
        <div className="grid grid-cols-1 gap-3">
          {favoritePayloads.map((payload, index) => (
            <PayloadCard key={payload.id} payload={payload} index={index} />
          ))}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
          <Heart size={40} className="mx-auto mb-3" style={{ color: 'var(--text-faint)' }} />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No favorites yet</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>Click the heart icon on any payload to save it here</p>
        </motion.div>
      )}
    </div>
  );
}
