import { motion } from 'motion/react';
import { Brain, Zap, Shield, BarChart3, Clock, Users } from 'lucide-react';

export function Solution() {
  const features = [
    {
      icon: Brain,
      title: 'MediPredict AI Scheduler',
      description: 'Advanced machine learning algorithms analyze patient flow patterns and predict optimal scheduling.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'Real-time Optimization',
      description: 'Dynamic queue management that adapts to changing conditions and updates schedules instantly.',
      gradient: 'from-cyan-500 to-teal-500'
    },
    {
      icon: Shield,
      title: 'Emergency Auto-Priority',
      description: 'Intelligent triage system automatically prioritizes critical cases while maintaining overall flow.',
      gradient: 'from-teal-500 to-green-500'
    },
    {
      icon: BarChart3,
      title: 'Fair Scheduling',
      description: 'Linear programming ensures equitable distribution of appointments and doctor workload.',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  const metrics = [
    { value: '50%', label: 'Wait Time Reduction', icon: Clock },
    { value: '20%', label: 'Doctor Efficiency', icon: Users },
    { value: '99.9%', label: 'System Uptime', icon: Shield },
    { value: '<100ms', label: 'Response Time', icon: Zap }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-200 rounded-full filter blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 mb-4">
            The Solution
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Intelligent Wait Time
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Management System
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            MediPredict combines queuing theory, linear programming, and AI to revolutionize hospital scheduling.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative h-full bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Glassmorphism effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>

                {/* Hover border effect */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} style={{ padding: '2px' }}>
                  <div className="w-full h-full bg-white rounded-3xl"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metrics dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-3xl p-8 lg:p-12 shadow-2xl"
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl text-white mb-2">Real-World Impact</h3>
            <p className="text-blue-100">Proven results from pilot implementations</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <metric.icon className="w-8 h-8 text-white mb-4" />
                <div className="text-4xl text-white mb-2">{metric.value}</div>
                <div className="text-blue-100">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
