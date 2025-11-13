import { motion } from 'motion/react';
import { useState } from 'react';
import { Clock, Users, Activity, TrendingUp, Calendar, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isOptimizing, setIsOptimizing] = useState(false);

  const stats = [
    { label: 'Avg Wait Time', value: '32', unit: 'min', change: '-45%', icon: Clock, color: 'from-blue-500 to-blue-600' },
    { label: 'Patients Today', value: '147', unit: '', change: '+12%', icon: Users, color: 'from-green-500 to-green-600' },
    { label: 'Active Doctors', value: '8', unit: '/10', change: '80%', icon: Activity, color: 'from-purple-500 to-purple-600' },
    { label: 'Efficiency', value: '92', unit: '%', change: '+18%', icon: TrendingUp, color: 'from-orange-500 to-orange-600' }
  ];

  const queue = [
    { id: 'P-001', name: 'Sarah Johnson', type: 'Regular', wait: '12 min', status: 'waiting' },
    { id: 'P-002', name: 'Michael Chen', type: 'Emergency', wait: '3 min', status: 'priority' },
    { id: 'P-003', name: 'Emma Wilson', type: 'Regular', wait: '18 min', status: 'waiting' },
    { id: 'P-004', name: 'James Brown', type: 'Consultation', wait: '25 min', status: 'waiting' },
    { id: 'P-005', name: 'Lisa Anderson', type: 'Follow-up', wait: '8 min', status: 'ready' }
  ];

  const schedule = [
    { time: '09:00', doctor: 'Dr. Smith', patient: 'John Doe', duration: '20 min', status: 'completed' },
    { time: '09:20', doctor: 'Dr. Johnson', patient: 'Jane Smith', duration: '15 min', status: 'completed' },
    { time: '09:40', doctor: 'Dr. Smith', patient: 'Sarah Johnson', duration: '20 min', status: 'active' },
    { time: '10:00', doctor: 'Dr. Williams', patient: 'Michael Chen', duration: '30 min', status: 'upcoming' },
    { time: '10:15', doctor: 'Dr. Johnson', patient: 'Emma Wilson', duration: '15 min', status: 'upcoming' }
  ];

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setIsOptimizing(false);
    }, 2000);
  };

  return (
    <section id="demo" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 mb-4">
            Live Demo
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Experience the
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              MediPredict Dashboard
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See real-time optimization in action with our interactive demo
          </p>
        </motion.div>

        {/* Dashboard container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
        >
          {/* Dashboard header */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-2xl text-white mb-1">Hospital Dashboard</h3>
                <p className="text-blue-100">Real-time scheduling optimization</p>
              </div>
              <Button
                onClick={handleOptimize}
                disabled={isOptimizing}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                {isOptimizing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent mr-2"></div>
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4 mr-2" />
                    Run Optimization
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-gray-50">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`text-sm px-2 py-1 rounded-full ${
                    stat.change.startsWith('+') || stat.change.includes('%') && !stat.change.startsWith('-') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {stat.change}
                  </div>
                </div>
                <div className="text-3xl text-gray-900 mb-1">
                  {stat.value}<span className="text-xl text-gray-500">{stat.unit}</span>
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 px-6">
            <div className="flex gap-6">
              {['overview', 'queue', 'schedule'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 border-b-2 transition-all duration-300 capitalize ${
                    activeTab === tab
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                    <h4 className="text-lg text-gray-900 mb-4">Wait Time Trend</h4>
                    <div className="space-y-3">
                      {[
                        { time: '8:00', wait: 45, color: 'bg-red-500' },
                        { time: '9:00', wait: 38, color: 'bg-orange-500' },
                        { time: '10:00', wait: 32, color: 'bg-yellow-500' },
                        { time: '11:00', wait: 28, color: 'bg-green-500' },
                        { time: '12:00', wait: 25, color: 'bg-green-600' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <span className="text-sm text-gray-600 w-12">{item.time}</span>
                          <div className="flex-1 bg-white rounded-full h-3 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.wait}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.1, duration: 0.8 }}
                              className={`h-full ${item.color}`}
                            ></motion.div>
                          </div>
                          <span className="text-sm text-gray-900 w-12">{item.wait}m</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                    <h4 className="text-lg text-gray-900 mb-4">Doctor Utilization</h4>
                    <div className="space-y-4">
                      {[
                        { name: 'Dr. Smith', util: 92, patients: 18 },
                        { name: 'Dr. Johnson', util: 88, patients: 16 },
                        { name: 'Dr. Williams', util: 85, patients: 15 },
                        { name: 'Dr. Brown', util: 78, patients: 14 }
                      ].map((doc, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-900">{doc.name}</span>
                            <span className="text-sm text-purple-600">{doc.util}% ({doc.patients} patients)</span>
                          </div>
                          <div className="bg-white rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${doc.util}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.1, duration: 0.8 }}
                              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                            ></motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'queue' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-3">
                  {queue.map((patient, idx) => (
                    <motion.div
                      key={patient.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.3 }}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${
                        patient.status === 'priority'
                          ? 'bg-red-50 border-red-200'
                          : patient.status === 'ready'
                          ? 'bg-green-50 border-green-200'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-gray-900">{patient.name}</div>
                          <div className="text-sm text-gray-600">{patient.id} • {patient.type}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Wait time</div>
                          <div className="text-gray-900">{patient.wait}</div>
                        </div>
                        {patient.status === 'priority' && (
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                        {patient.status === 'ready' && (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'schedule' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-3">
                  {schedule.map((slot, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.3 }}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 ${
                        slot.status === 'active'
                          ? 'bg-blue-50 border-blue-200'
                          : slot.status === 'completed'
                          ? 'bg-gray-50 border-gray-200'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-900">{slot.time}</span>
                        </div>
                        <div className="h-8 w-px bg-gray-300"></div>
                        <div>
                          <div className="text-gray-900">{slot.doctor}</div>
                          <div className="text-sm text-gray-600">{slot.patient}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">{slot.duration}</span>
                        <div className={`px-3 py-1 rounded-full text-xs ${
                          slot.status === 'active'
                            ? 'bg-blue-600 text-white'
                            : slot.status === 'completed'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}>
                          {slot.status}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}