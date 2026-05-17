import { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import MapWidget from './components/MapWidget'
import GaugeWidget from './components/GaugeWidget'
import AlertFeed from './components/AlertFeed'
import { Flame, ShieldAlert, Thermometer, Wind, Droplets } from 'lucide-react'

function App() {
  const [events, setEvents] = useState([])
  const [latestEvent, setLatestEvent] = useState(null)
  const notifiedRef = useRef(null)
  const [notificationStatus, setNotificationStatus] = useState("default")

  useEffect(() => {
    if ("Notification" in window) {
      setNotificationStatus(Notification.permission)
    }
  }, [])

  const requestNotificationPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission()
      setNotificationStatus(permission)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/dashboard/latest')
        setEvents(response.data)
        if (response.data.length > 0) {
          const latest = response.data[0]
          setLatestEvent(latest)
          
          if (latest.riskIndex >= 0.8 && latest.timestamp !== notifiedRef.current) {
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification("🔥 FOREST SENTINEL ALERT", {
                body: `High Risk Detected! Risk Index: ${(latest.riskIndex * 100).toFixed(1)}%`
              })
            }
            notifiedRef.current = latest.timestamp
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 selection:bg-rose-500/30">
      <header className="mb-8 flex items-center justify-between border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20">
            <Flame className="w-8 h-8 text-rose-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
              Forest Sentinel
            </h1>
            <p className="text-slate-400 text-sm mt-1">AI-Powered Wildfire Detection System</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {notificationStatus !== "granted" && (
            <button 
              onClick={requestNotificationPermission}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm font-medium rounded-lg transition-colors border border-slate-700"
            >
              Enable Notifications
            </button>
          )}
          {latestEvent?.fireDetected && (
            <div className="flex items-center gap-2 px-4 py-2 bg-rose-500/20 text-rose-400 rounded-full border border-rose-500/30 animate-pulse">
              <ShieldAlert className="w-5 h-5" />
              <span className="font-semibold text-sm">ACTIVE FIRE DETECTED</span>
            </div>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Left Column (Map & Stats) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl relative h-[500px]">
            <MapWidget events={events} />
            <div className="absolute top-4 left-4 z-[400] bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-xl shadow-xl">
              <h3 className="text-slate-300 font-medium text-sm mb-3">Live Environment</h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <Thermometer className="w-5 h-5 text-orange-400" />
                  <span className="text-lg font-semibold">{latestEvent?.temperature?.toFixed(1) || '--'}°C</span>
                </div>
                <div className="flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-blue-400" />
                  <span className="text-lg font-semibold">{latestEvent?.humidity?.toFixed(1) || '--'}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <Wind className="w-5 h-5 text-teal-400" />
                  <span className="text-lg font-semibold">{latestEvent?.windSpeed?.toFixed(1) || '--'} km/h</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Gauge & Alerts) */}
        <div className="flex flex-col gap-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col items-center justify-center">
            <h2 className="text-xl font-semibold mb-6 self-start text-slate-200">Fire Risk Index</h2>
            <GaugeWidget value={latestEvent?.riskIndex || 0} />
            <p className="mt-6 text-slate-400 text-center text-sm">
              Predicted using XGBoost based on live weather data.
            </p>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex-grow flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-200">Recent Alerts</h2>
              <span className="px-2 py-1 bg-slate-800 text-xs rounded-md text-slate-400">Live</span>
            </div>
            <div className="flex-grow overflow-hidden">
              <AlertFeed events={events} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
