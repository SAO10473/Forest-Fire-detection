import { AlertTriangle, Info } from 'lucide-react'

export default function AlertFeed({ events }) {
  // Filter only high priority events
  const alerts = events.filter(e => e.riskIndex >= 0.8)

  if (alerts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3 mt-10">
        <Info className="w-8 h-8 opacity-50" />
        <p>No critical alerts.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 overflow-y-auto pr-2 max-h-[300px]">
      {alerts.map((alert, idx) => (
        <div 
          key={idx} 
          className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 flex items-start gap-4"
        >
          <div className="p-2 bg-rose-500/20 rounded-lg shrink-0 mt-1">
            <AlertTriangle className="w-5 h-5 text-rose-500" />
          </div>
          <div>
            <h4 className="font-semibold text-rose-400">
              {alert.fireDetected ? 'Fire Detected' : 'Critical Fire Risk'}
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              {new Date(alert.timestamp).toLocaleString()}
            </p>
            <p className="text-sm text-slate-300 mt-2">
              Risk Index: {(alert.riskIndex * 100).toFixed(1)}% | 
              Temp: {alert.temperature.toFixed(1)}°C | 
              Wind: {alert.windSpeed.toFixed(1)}km/h
            </p>
            {alert.alertSent && (
              <p className="text-xs text-rose-300 mt-2 font-medium">✓ SMS/Email Dispatched</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
