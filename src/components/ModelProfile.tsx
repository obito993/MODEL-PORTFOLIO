import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

type MeasurementKey = 'default' | 'height' | 'weight' | 'waist' | 'hips' | 'shoe';

const MEASUREMENT_CALLOUTS: {
  key: MeasurementKey;
  label: string;
  value: string;
  top: string;
  left: string;
  labelSide: 'left' | 'right';
  poseSrc?: string;
}[] = [
  {
    key: 'height',
    label: 'Height',
    value: '5\'4"',
    top: '14%',
    left: '58%',
    labelSide: 'right',
    poseSrc: '/images/optimized/studio/36105.webp',
  },
  {
    key: 'weight',
    label: 'Weight',
    value: 'Unpublished',
    top: '30%',
    left: '44%',
    labelSide: 'left',
  },
  {
    key: 'waist',
    label: 'Waist',
    value: '26 inches',
    top: '47%',
    left: '56%',
    labelSide: 'right',
    poseSrc: '/images/optimized/studio/36111.webp',
  },
  {
    key: 'hips',
    label: 'Hips',
    value: '28 inches',
    top: '56%',
    left: '44%',
    labelSide: 'left',
    poseSrc: '/images/optimized/studio/36118.webp',
  },
  {
    key: 'shoe',
    label: 'Shoe Size',
    value: 'UK 7',
    top: '88%',
    left: '55%',
    labelSide: 'right',
    poseSrc: '/images/optimized/studio/DSC00128.webp',
  },
];

const NORMAL_SRC = '/images/optimized/studio/36105.webp';
const AURA_SRC = '/images/optimized/studio/DSC00120.webp';

export function ModelProfile() {
  const [activeMeasurement, setActiveMeasurement] = useState<MeasurementKey>('default');
  const [isAuraLook, setIsAuraLook] = useState(false);

  const activeCallout = MEASUREMENT_CALLOUTS.find((m) => m.key === activeMeasurement);
  const baseSrc = isAuraLook ? AURA_SRC : NORMAL_SRC;
  const displaySrc = activeCallout?.poseSrc && !isAuraLook ? activeCallout.poseSrc : baseSrc;

  return (
    <div className="max-w-2xl mx-auto">
      <div
        className="relative aspect-[3/4] max-h-[82vh] w-full mx-auto bg-[#F4F4F2] rounded-sm overflow-hidden select-none"
        onClick={() => setActiveMeasurement('default')}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={displaySrc}
            src={displaySrc}
            alt="MARKANDEYAN"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-contain"
          />
        </AnimatePresence>

        {/* Independent Centre Hotspot (switches photograph only, no text label) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveMeasurement('default');
            setIsAuraLook((v) => !v);
          }}
          aria-label="Toggle alternate studio look"
          style={{ top: '40%', left: '50%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-24 rounded-full bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7A1C24]"
        />

        {/* Minimal Measurement Hotspots (labels hidden until touched) */}
        {MEASUREMENT_CALLOUTS.map((m) => {
          const isSelected = activeMeasurement === m.key;
          return (
            <div
              key={m.key}
              style={{ top: m.top, left: m.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveMeasurement(isSelected ? 'default' : m.key)}
                aria-label={m.label}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  isSelected
                    ? 'bg-[#7A1C24] border-[#F5F4F0] scale-125'
                    : 'bg-[#0B0B0D]/45 border-[#F5F4F0]/80 hover:scale-125 hover:bg-[#7A1C24]'
                }`}
              />

              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, x: m.labelSide === 'right' ? -6 : 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: m.labelSide === 'right' ? -6 : 6 }}
                    transition={{ duration: 0.25 }}
                    className={`absolute top-1/2 -translate-y-1/2 flex items-center pointer-events-none ${
                      m.labelSide === 'right' ? 'left-4 flex-row' : 'right-4 flex-row-reverse'
                    }`}
                  >
                    <span className="w-8 h-px bg-[#7A1C24]" />
                    <div className="bg-[#070708]/90 text-[#F5F4F0] border border-[#7A1C24] px-3 py-1.5 rounded-sm whitespace-nowrap">
                      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                        {m.label}
                      </div>
                      <div className="font-mono text-xs">{m.value}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
