import React, { useState, useEffect } from 'react';
import { Battery, Play, Square, Wifi, MapPin, Droplets, Calendar, Wheat, Activity, AlertTriangle, Heart } from 'lucide-react';

function App() {
  const [droneActive, setDroneActive] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(78);
  const [isConnected, setIsConnected] = useState(true);
  const [landCoverage, setLandCoverage] = useState(45); // percentage
  const [currentSprayRate, setCurrentSprayRate] = useState(2.5); // L/min

  // Simulate battery drain when drone is active
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (droneActive) {
      interval = setInterval(() => {
        setBatteryLevel(prev => Math.max(0, prev - 0.1));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [droneActive]);

  // Mock data for pesticide usage history (last 30 days)
  const pesticideHistory = [
    { day: 1, amount: 12 }, { day: 3, amount: 15 }, { day: 5, amount: 8 },
    { day: 8, amount: 18 }, { day: 12, amount: 22 }, { day: 15, amount: 14 },
    { day: 18, amount: 19 }, { day: 22, amount: 16 }, { day: 25, amount: 20 },
    { day: 28, amount: 13 }, { day: 30, amount: 17 }
  ];

  // Mock data for plant health monitoring (last 30 days)
  const plantHealthHistory = [
    { day: 1, healthy: 85, diseased: 10, damage: 5, health: 85 },
    { day: 3, healthy: 82, diseased: 12, damage: 6, health: 82 },
    { day: 5, healthy: 88, diseased: 8, damage: 4, health: 88 },
    { day: 8, healthy: 90, diseased: 7, damage: 3, health: 90 },
    { day: 12, healthy: 87, diseased: 9, damage: 4, health: 87 },
    { day: 15, healthy: 89, diseased: 8, damage: 3, health: 89 },
    { day: 18, healthy: 91, diseased: 6, damage: 3, health: 91 },
    { day: 22, healthy: 86, diseased: 10, damage: 4, health: 86 },
    { day: 25, healthy: 93, diseased: 5, damage: 2, health: 93 },
    { day: 28, healthy: 88, diseased: 8, damage: 4, health: 88 },
    { day: 30, healthy: 92, diseased: 6, damage: 2, health: 92 }
  ];

  const toggleDrone = () => {
    setDroneActive(!droneActive);
  };

  const getBatteryColor = () => {
    if (batteryLevel > 60) return 'text-green-500';
    if (batteryLevel > 30) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-green-500">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <Wheat className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">AgriYathra</h1>
                <p className="text-sm text-gray-600">Smart Drone Farming Assistant</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Live Video Feed - Main Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gray-900 text-white px-6 py-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                    Live Drone Feed
                  </h2>
                  <span className="text-sm text-gray-300">1080p HD</span>
                </div>
              </div>
              <div className="aspect-video bg-gradient-to-br from-green-200 to-green-400 flex items-center justify-center relative">
                {/* Simulated video feed */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-300 via-yellow-200 to-green-400"></div>
                <div className="absolute inset-0 opacity-30">
                  <div className="grid grid-cols-8 h-full">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div
                        key={i}
                        className={`${
                          Math.random() > 0.7 ? 'bg-green-600' : 
                          Math.random() > 0.4 ? 'bg-yellow-500' : 'bg-green-400'
                        } opacity-60`}
                      />
                    ))}
                  </div>
                </div>
                <div className="relative z-10 text-center text-white">
                  <div className="text-6xl mb-4">🚁</div>
                  <p className="text-xl font-semibold">Drone Camera Active</p>
                  <p className="text-sm opacity-90">Altitude: 50m | Speed: 15 km/h</p>
                </div>
                
                {/* Live status indicators */}
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                  <div className="bg-black bg-opacity-50 rounded-lg px-3 py-2 text-white text-sm">
                    GPS: 12.9716° N, 77.5946° E
                  </div>
                  <div className="bg-black bg-opacity-50 rounded-lg px-3 py-2 text-white text-sm">
                    Wind: 8 km/h NE
                  </div>
                </div>
              </div>
            </div>

            {/* Land Coverage Visualization */}
            <div className="bg-white rounded-2xl shadow-xl mt-8 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                  <MapPin className="mr-3 text-green-600" size={24} />
                  Field Coverage Map
                </h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-10 gap-1 aspect-video bg-gray-100 rounded-lg p-4">
                  {Array.from({ length: 100 }).map((_, i) => {
                    const isSprayedArea = i < landCoverage;
                    const isCurrentArea = i === Math.floor(landCoverage);
                    return (
                      <div
                        key={i}
                        className={`
                          aspect-square rounded-sm transition-all duration-300
                          ${isCurrentArea ? 'bg-blue-500 animate-pulse' : 
                            isSprayedArea ? 'bg-green-500' : 'bg-gray-300'}
                        `}
                      />
                    );
                  })}
                </div>
                <div className="flex justify-between mt-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Sprayed ({landCoverage}%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-500 rounded animate-pulse"></div>
                    <span>Current Position</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <span>Pending ({100 - landCoverage}%)</span>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-2xl font-bold text-green-600">{landCoverage}% Complete</p>
                  <p className="text-sm text-gray-600">Estimated time remaining: {Math.round((100 - landCoverage) * 2.5)} minutes</p>
                </div>
              </div>
            </div>

            {/* Plant Health Monitoring */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Activity className="mr-3 text-green-600" size={24} />
                  Plant Health Monitor
                </h3>
              </div>
              <div className="p-6">
                {/* Current Health Status */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Heart className="mx-auto text-green-600 mb-2" size={32} />
                    <p className="text-2xl font-bold text-green-600">
                      {plantHealthHistory[plantHealthHistory.length - 1].healthy}%
                    </p>
                    <p className="text-sm text-gray-600">Healthy</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="mx-auto text-yellow-600 mb-2" size={32} />
                    <p className="text-2xl font-bold text-yellow-600">
                      {plantHealthHistory[plantHealthHistory.length - 1].diseased}%
                    </p>
                    <p className="text-sm text-gray-600">Diseased</p>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="w-8 h-8 mx-auto mb-2 bg-red-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg">⚠</span>
                    </div>
                    <p className="text-2xl font-bold text-red-600">
                      {plantHealthHistory[plantHealthHistory.length - 1].damage}%
                    </p>
                    <p className="text-sm text-gray-600">Damaged</p>
                  </div>
                </div>

                {/* Health Trend Chart */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">30-Day Health Trend</h4>
                  <div className="space-y-2">
                    {plantHealthHistory.slice(-7).map((day, index) => (
                      <div key={day.day} className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>Day {day.day}</span>
                          <span>Overall: {day.health}%</span>
                        </div>
                        <div className="flex h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="bg-green-500 transition-all duration-300"
                            style={{ width: `${day.healthy}%` }}
                            title={`Healthy: ${day.healthy}%`}
                          ></div>
                          <div
                            className="bg-yellow-500 transition-all duration-300"
                            style={{ width: `${day.diseased}%` }}
                            title={`Diseased: ${day.diseased}%`}
                          ></div>
                          <div
                            className="bg-red-500 transition-all duration-300"
                            style={{ width: `${day.damage}%` }}
                            title={`Damaged: ${day.damage}%`}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Legend */}
                  <div className="flex justify-center space-x-6 mt-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-green-500 rounded"></div>
                      <span>Healthy</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                      <span>Diseased</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded"></div>
                      <span>Damaged</span>
                    </div>
                  </div>
                </div>

                {/* Health Summary */}
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold">Trend:</span> {
                      plantHealthHistory[plantHealthHistory.length - 1].health > 
                      plantHealthHistory[plantHealthHistory.length - 2].health ? 
                      '📈 Improving' : '📉 Needs Attention'
                    }
                  </p>
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold">Avg Health:</span> {
                      Math.round(plantHealthHistory.reduce((sum, day) => sum + day.health, 0) / plantHealthHistory.length)
                    }% this month
                  </p>
                </div>

                {/* Pesticide Usage Integration */}
                <div className="mt-6 space-y-3">
                  <h4 className="font-semibold text-gray-700 flex items-center">
                    <Droplets className="mr-2 text-blue-600" size={20} />
                    Pesticide Usage (Last 7 Days)
                  </h4>
                  <div className="space-y-2">
                    {pesticideHistory.slice(-7).map((day, index) => (
                      <div key={day.day} className="flex items-center space-x-3">
                        <span className="text-xs text-gray-500 w-12">Day {day.day}</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                            style={{ width: `${(day.amount / 25) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-semibold text-gray-700 w-8">{day.amount}L</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-3 p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-800">
                      <span className="font-semibold">Weekly Total:</span> {pesticideHistory.slice(-7).reduce((sum, day) => sum + day.amount, 0)}L
                    </p>
                    <p className="text-sm text-green-800">
                      <span className="font-semibold">Daily Average:</span> {Math.round(pesticideHistory.slice(-7).reduce((sum, day) => sum + day.amount, 0) / 7)}L
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Controls and Stats */}
          <div className="space-y-8">
            
            {/* Drone Controls */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900">Drone Control</h3>
              </div>
              <div className="p-6 space-y-6">
                
                {/* Battery Status */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">Battery Level</span>
                    <span className={`text-sm font-bold ${getBatteryColor()}`}>
                      {Math.round(batteryLevel)}%
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Battery className={getBatteryColor()} size={24} />
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div
                          className={`h-4 rounded-full transition-all duration-300 ${
                            batteryLevel > 60 ? 'bg-green-500' :
                            batteryLevel > 30 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${batteryLevel}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {batteryLevel > 20 ? `${Math.round(batteryLevel * 1.2)} minutes remaining` : 'Low battery - Return to base soon'}
                  </p>
                </div>

                {/* Start/Stop Control */}
                <div className="text-center">
                  <button
                    onClick={toggleDrone}
                    className={`
                      w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3
                      ${droneActive 
                        ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-200' 
                        : 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-200'
                      }
                    `}
                  >
                    {droneActive ? <Square size={24} /> : <Play size={24} />}
                    <span>{droneActive ? 'Stop Drone' : 'Start Drone'}</span>
                  </button>
                  <p className="text-sm text-gray-600 mt-2">
                    Status: <span className={`font-semibold ${droneActive ? 'text-green-600' : 'text-gray-500'}`}>
                      {droneActive ? 'Active & Spraying' : 'Standby'}
                    </span>
                  </p>
                </div>

                {/* Current Spray Rate */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Droplets className="text-blue-600" size={24} />
                    <div>
                      <p className="text-sm text-gray-700">Current Spray Rate</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {droneActive ? currentSprayRate : '0.0'} L/min
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;