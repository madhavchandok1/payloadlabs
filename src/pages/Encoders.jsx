import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Binary, ArrowDown, Sparkles } from 'lucide-react';
import { ENCODER_TYPES, ENCODER_LABELS, ENCODER_DESCRIPTIONS } from '../data/encoders';
import { applyEncoder, applyDecoder } from '../utils/encoders';
import CopyButton from '../components/common/CopyButton';
import CodeBlock from '../components/common/CodeBlock';
import PageHero from '../components/common/PageHero';

export default function Encoders() {
  const [input, setInput] = useState('');
  const [selectedEncoder, setSelectedEncoder] = useState(ENCODER_TYPES.BASE64);
  const [showDecode, setShowDecode] = useState(false);

  const encoded = useMemo(() => {
    if (!input) return '';
    return applyEncoder(selectedEncoder, input);
  }, [input, selectedEncoder]);

  const decoded = useMemo(() => {
    if (!encoded || !showDecode) return '';
    return applyDecoder(selectedEncoder, encoded);
  }, [encoded, selectedEncoder, showDecode]);

  const encoderTypes = Object.entries(ENCODER_LABELS);

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHero
        icon={Binary}
        title={<>Payload Encoders <Sparkles size={16} className="text-violet-400" /></>}
        subtitle={`${encoderTypes.length} encoding methods`}
        gradient="from-violet-500 to-fuchsia-500"
        glowColor="rgba(139, 92, 246, 0.1)"
      />

      {/* Encoder Selection */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {encoderTypes.map(([type, label]) => (
          <motion.button
            key={type}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedEncoder(type)}
            className="relative p-3 rounded-xl border text-left transition-all duration-200"
            style={{
              borderColor: selectedEncoder === type ? 'rgba(139, 92, 246, 0.4)' : 'var(--border-primary)',
              background: selectedEncoder === type ? 'rgba(139, 92, 246, 0.1)' : 'var(--bg-card)',
              color: selectedEncoder === type ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
          >
            <span className="text-xs font-medium">{label}</span>
            {selectedEncoder === type && (
              <motion.div
                layoutId="encoder-indicator"
                className="absolute inset-0 rounded-xl border-2"
                style={{ borderColor: 'rgba(139, 92, 246, 0.5)' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Description */}
      <div className="text-xs rounded-lg px-4 py-2.5 border" style={{ color: 'var(--text-dim)', background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
        {ENCODER_DESCRIPTIONS[selectedEncoder]}
      </div>

      {/* Input */}
      <div>
        <label className="block text-xs mb-2 font-mono uppercase tracking-wider" style={{ color: 'var(--text-dim)' }}>
          Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to encode..."
          rows={4}
          className="w-full text-sm rounded-xl p-4 outline-none font-mono resize-none border"
          style={{ background: 'var(--bg-input)', borderColor: 'var(--border-secondary)', color: 'var(--text-primary)' }}
        />
      </div>

      {/* Arrow */}
      <div className="flex justify-center">
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ color: 'var(--accent)' }}>
          <ArrowDown size={24} />
        </motion.div>
      </div>

      {/* Output */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-dim)' }}>
            Encoded Output
          </label>
          {encoded && <CopyButton text={encoded} />}
        </div>
        {encoded ? (
          <CodeBlock code={encoded} language="plaintext" title={`${ENCODER_LABELS[selectedEncoder]} Output`} />
        ) : (
          <div className="rounded-xl p-8 text-center border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <p className="text-sm" style={{ color: 'var(--text-faint)' }}>Output will appear here</p>
          </div>
        )}
      </div>

      {/* Decode toggle */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={showDecode}
          onChange={(e) => setShowDecode(e.target.checked)}
          className="w-4 h-4 rounded"
        />
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Show decoded verification</span>
      </label>

      {showDecode && decoded && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <label className="block text-xs mb-2 font-mono uppercase tracking-wider" style={{ color: 'var(--text-dim)' }}>
            Decoded Verification
          </label>
          <CodeBlock code={decoded} language="plaintext" title="Decoded" />
        </motion.div>
      )}
    </div>
  );
}
