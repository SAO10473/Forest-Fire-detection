export default function GaugeWidget({ value }) {
  // Value is between 0 and 1
  const percentage = Math.round(value * 100);
  const rotation = -90 + (percentage / 100) * 180; // from -90deg to +90deg
  
  let colorClass = "text-teal-500";
  let bgClass = "bg-teal-500";
  let statusText = "LOW RISK";
  
  if (value > 0.8) {
    colorClass = "text-rose-500";
    bgClass = "bg-rose-500";
    statusText = "CRITICAL RISK";
  } else if (value > 0.5) {
    colorClass = "text-orange-500";
    bgClass = "bg-orange-500";
    statusText = "MODERATE RISK";
  }

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-48 h-24 overflow-hidden">
        {/* Background Arc */}
        <div className="absolute top-0 left-0 w-48 h-48 rounded-full border-[20px] border-slate-800"></div>
        {/* Foreground Arc */}
        <div 
          className={`absolute top-0 left-0 w-48 h-48 rounded-full border-[20px] border-t-transparent border-l-transparent border-b-transparent ${colorClass}`}
          style={{ 
            transform: `rotate(${rotation}deg)`,
            transformOrigin: '50% 50%',
            transition: 'transform 1s ease-out'
          }}
        ></div>
        {/* Center cover */}
        <div className="absolute bottom-0 left-[50%] -translate-x-[50%] w-36 h-18 bg-slate-900 rounded-t-full"></div>
      </div>
      
      <div className="absolute bottom-0 flex flex-col items-center translate-y-6">
        <span className={`text-4xl font-black ${colorClass}`}>{percentage}%</span>
        <span className="text-xs font-bold tracking-widest text-slate-400 mt-1">{statusText}</span>
      </div>
    </div>
  )
}
