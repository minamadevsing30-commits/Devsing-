import React, { useState, useEffect } from 'react';

export const EarningsEstimator: React.FC = () => {
  const [directs, setDirects] = useState<number>(3);
  const [levels, setLevels] = useState<number>(4);
  const [earnings, setEarnings] = useState<number>(0);

  const calculateEarnings = (d: number, l: number) => {
    const baseDirect = 100;
    let directIncome = 0;
    
    // Basic Direct Calculation
    for (let i = 0; i < d; i++) {
      directIncome += baseDirect;
    }

    // Level Bonus Calculation (Geometric decay logic)
    let levelIncome = 0;
    for (let lvl = 1; lvl <= l; lvl++) {
      // 50% decay each level: 1, 0.5, 0.25...
      const multiplier = Math.pow(0.5, lvl - 1);
      // Assume growth factor of 2 per level (simplified model)
      const membersAtLevel = Math.pow(2, lvl); 
      // 10% of base * multiplier * volume
      levelIncome += Math.round(baseDirect * multiplier * membersAtLevel * 0.1);
    }

    return directIncome + levelIncome;
  };

  useEffect(() => {
    setEarnings(calculateEarnings(directs, levels));
  }, [directs, levels]);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-indigo-200">
          <label>Direct Referrals</label>
          <span>{directs}</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="20" 
          value={directs} 
          onChange={(e) => setDirects(Number(e.target.value))} 
          className="w-full h-2 bg-indigo-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-indigo-200">
          <label>Growth Levels</label>
          <span>{levels}</span>
        </div>
        <input 
          type="range" 
          min="1" 
          max="7" 
          value={levels} 
          onChange={(e) => setLevels(Number(e.target.value))} 
          className="w-full h-2 bg-indigo-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
        />
      </div>

      <div className="pt-4 border-t border-indigo-800/50">
        <div className="text-indigo-200 text-sm mb-1">Estimated Monthly Income</div>
        <div className="text-4xl font-bold text-white tracking-tight">
          ₹{earnings.toLocaleString('en-IN')}
        </div>
      </div>
    </div>
  );
};