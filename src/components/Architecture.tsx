import { motion } from 'motion/react';
import { Database, Settings, BarChart3, Monitor, ArrowRight } from 'lucide-react';

export function Architecture() {
  const components = [
    {
      title: 'Data Input',
      icon: Database,
      items: ['Patient records', 'Doctor schedules', 'Historical data', 'Real-time updates'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Queue Model',
      icon: Settings,
      items: ['SimPy simulation', 'Arrival patterns', 'Service times', 'Priority logic'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'LP Optimizer',
      icon: BarChart3,
      items: ['PuLP solver', 'Constraint handling', 'Resource allocation', 'Objective function'],
      color: 'from-pink-500 to-pink-600'
    },
    {
      title: 'Dashboard UI',
      icon: Monitor,
      items: ['React interface', 'Real-time updates', 'Analytics view', 'Admin controls'],
      color: 'from-cyan-500 to-cyan-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 mb-4">
            System Architecture
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Engineered for
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Scale & Performance
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A modular, scalable architecture designed to handle thousands of concurrent optimizations
          </p>
        </motion.div>

        {/* Architecture flow */}
        <div className="relative mb-16">
          <div className="grid md:grid-cols-4 gap-4 lg:gap-6">
            {components.map((component, index) => (
              <div key={index} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="group h-full"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${component.color} flex items-center justify-center shadow-lg mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      <component.icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg text-center mb-4 text-gray-900">{component.title}</h3>

                    {/* Items */}
                    <ul className="space-y-2">
                      {component.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className={`mt-1.5 w-1 h-1 rounded-full bg-gradient-to-br ${component.color} flex-shrink-0`}></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Arrow */}
                {index < components.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 lg:-right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Flow line (mobile) */}
          <div className="md:hidden absolute top-0 left-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 opacity-20"></div>
        </div>

        {/* Detailed architecture diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 lg:p-12 shadow-2xl"
        >
          <h3 className="text-3xl text-white mb-8 text-center">Data Flow Architecture</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Input Layer */}
            <div className="space-y-4">
              <div className="text-center">
                <div className="inline-block px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 mb-4">
                  Input Layer
                </div>
              </div>
              <div className="space-y-3">
                {['Patient Queue', 'Doctor Availability', 'Resource Constraints', 'Emergency Flags'].map((item, idx) => (
                  <div key={idx} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
                    <div className="text-gray-300 text-sm">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Processing Layer */}
            <div className="space-y-4">
              <div className="text-center">
                <div className="inline-block px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 mb-4">
                  Processing Layer
                </div>
              </div>
              <div className="space-y-3">
                {['Queue Simulation', 'Optimization Engine', 'Constraint Solver', 'Priority Algorithm'].map((item, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30">
                    <div className="text-gray-300 text-sm">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Output Layer */}
            <div className="space-y-4">
              <div className="text-center">
                <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 mb-4">
                  Output Layer
                </div>
              </div>
              <div className="space-y-3">
                {['Optimized Schedule', 'Wait Time Predictions', 'Resource Allocation', 'Analytics Dashboard'].map((item, idx) => (
                  <div key={idx} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
                    <div className="text-gray-300 text-sm">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance metrics */}
          <div className="mt-8 pt-8 border-t border-gray-700">
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  10,000+
                </div>
                <div className="text-gray-400 text-sm">Optimizations/day</div>
              </div>
              <div>
                <div className="text-3xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  99.9%
                </div>
                <div className="text-gray-400 text-sm">Uptime guarantee</div>
              </div>
              <div>
                <div className="text-3xl bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-2">
                  &lt;100ms
                </div>
                <div className="text-gray-400 text-sm">Response time</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}