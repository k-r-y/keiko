import React from 'react';
import { KEYBOARD_ROWS, FINGER_COLORS, getCharKeyInfo } from '../../data/keyboardLayout';
import { X, Keyboard as KeyboardIcon, Sparkles } from 'lucide-react';

export default function IDEKeyboardVisualizer({
  targetChar = '',
  isOpen = true,
  onClose,
  theme = {},
}) {
  if (!isOpen) return null;

  const keyInfo = getCharKeyInfo(targetChar);
  const activeKeyName = keyInfo?.key?.toLowerCase();
  const activeFinger = keyInfo?.finger;
  const requiresShift = keyInfo?.requiresShift;
  const fingerData = activeFinger ? FINGER_COLORS[activeFinger] : null;

  return (
    <div className="bg-black/85 backdrop-blur-3xl border-t border-white/[0.08] p-3 sm:p-4 select-none animate-in slide-in-from-bottom duration-200 shrink-0 font-sans">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.06] text-xs">
        <div className="flex items-center gap-2">
          <KeyboardIcon className="w-3.5 h-3.5 text-[#2997ff]" />
          <span className="font-semibold text-[#f5f5f7]">Touch Typing Guide</span>
          {targetChar && (
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-white flex items-center gap-1.5 ml-2">
              <span>Next:</span>
              <span className="font-bold text-[#30d158] bg-black/40 px-1 rounded">
                {targetChar === ' ' ? 'Space' : targetChar === '\n' ? 'Enter ↵' : targetChar}
              </span>
              {fingerData && (
                <span className="text-[#86868b] border-l border-white/10 pl-1.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: fingerData.color }} />
                  <span>{fingerData.name}</span>
                  {requiresShift && <span className="text-amber-300 font-semibold">(Shift)</span>}
                </span>
              )}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-[10px] text-[#86868b] font-mono">
            Toggle: <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15">⌘J</kbd>
          </span>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 rounded-full text-[#86868b] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Close Keyboard Guide"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Keyboard Matrix Container */}
      <div className="flex flex-col items-center gap-1 overflow-x-auto py-1">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-1 justify-center min-w-max">
            {row.map((item, keyIdx) => {
              const itemKeyLower = item.key.toLowerCase();
              const isMatch = activeKeyName && (itemKeyLower === activeKeyName || (item.shift && item.shift.toLowerCase() === activeKeyName));
              
              // Shift key lighting
              const isShiftHighlight = requiresShift && (
                (item.key === 'ShiftLeft' && activeFinger && activeFinger.startsWith('R')) ||
                (item.key === 'ShiftRight' && activeFinger && activeFinger.startsWith('L'))
              );

              const fingerMeta = FINGER_COLORS[item.finger] || FINGER_COLORS.T;
              const isHome = item.isHomeRow;

              let keyStyle = 'bg-white/[0.04] text-[#86868b] border-white/[0.08] hover:border-white/20';

              if (isMatch) {
                keyStyle = `ring-2 ring-white text-white font-bold shadow-[0_0_12px_rgba(255,255,255,0.6)] ${fingerMeta.bg}`;
              } else if (isShiftHighlight) {
                keyStyle = 'ring-2 ring-amber-400 bg-amber-500/30 text-amber-200 font-bold animate-pulse';
              } else if (isHome) {
                keyStyle = 'bg-white/[0.07] text-[#a1a1a6] border-white/[0.12]';
              }

              return (
                <div
                  key={keyIdx}
                  className={`h-8 sm:h-9 ${item.width} rounded-md border flex flex-col items-center justify-center text-[10px] sm:text-[11px] font-mono transition-all relative ${keyStyle}`}
                >
                  {/* Key Label */}
                  {item.shift ? (
                    <div className="flex flex-col items-center leading-none">
                      <span className={`text-[8px] sm:text-[9px] ${isMatch && requiresShift ? 'text-white font-bold' : 'text-[#86868b]/70'}`}>
                        {item.shift}
                      </span>
                      <span className="font-medium">{item.key}</span>
                    </div>
                  ) : (
                    <span className="font-medium truncate px-1">
                      {item.display || item.key}
                    </span>
                  )}

                  {/* F and J tactile bump indicator */}
                  {item.hasBump && (
                    <div className="w-2.5 h-[1.5px] bg-white/40 rounded-full absolute bottom-1" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
