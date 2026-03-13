import React, { useState } from 'react';
import { motion } from 'motion/react';
import { immigrationPathways } from '../data';
import { Route } from 'lucide-react';

export default function ImmigrationPathway() {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
          <Route className="w-5 h-5 text-emerald-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">技术移民路线图 (PR Pathway)</h3>
          <p className="text-sm text-slate-500">点击卡片查看详细要求</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 perspective-1000">
        {immigrationPathways.map((step) => {
          const isFlipped = flippedCards[step.id];
          
          return (
            <div 
              key={step.id}
              className="relative h-48 cursor-pointer group"
              onClick={() => toggleCard(step.id)}
            >
              <motion.div
                className="w-full h-full relative preserve-3d"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front */}
                <div 
                  className="absolute inset-0 backface-hidden bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-center items-center text-center shadow-sm group-hover:border-emerald-200 transition-colors"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <h4 className="font-bold text-slate-800 text-sm mb-2">{step.title}</h4>
                  <p className="text-xs text-slate-600">{step.front}</p>
                  <div className="absolute bottom-3 text-[10px] text-slate-400 uppercase tracking-wider">点击翻转</div>
                </div>

                {/* Back */}
                <div 
                  className="absolute inset-0 backface-hidden bg-emerald-600 text-white rounded-xl p-5 flex flex-col justify-center items-center text-center shadow-md"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <h4 className="font-bold text-emerald-50 text-sm mb-2">{step.title} 详情</h4>
                  <p className="text-xs text-emerald-100 leading-relaxed">{step.back}</p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
