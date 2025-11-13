import { motion } from 'motion/react';
import { Users, Brain, Calendar, ArrowRight } from 'lucide-react';

export function OptimizationFlow() {
  const steps = [
    {
      icon: Users,
      title: 'Patient Queue',
      description: 'Real-time patient data collection',
      details: ['Patient registration', 'Symptom analysis', 'Priority assessment', 'Historical data'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Brain,
      title: 'AI Engine',
      description: 'Intelligent processing & optimization',
      details: ['Queuing theory model', 'Linear programming', 'Pattern recognition', 'Predictive analytics'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Calendar,
      title: 'Optimized Schedule',
      description: 'Smart doctor & resource allocation',
      details: ['Dynamic scheduling', 'Load balancing', 'Emergency priority', 'Real-time updates'],
      color: 'from-cyan-500 to-cyan-600'
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 mb-4">
            How It Works
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Optimization Flow
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From patient arrival to optimized scheduling in milliseconds
          </p>
        </motion.div>

        {/* Flow diagram */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative group"
                >
                  {/* Card */}
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                    {/* Icon */}
                    <div className="relative mb-6">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg mx-auto group-hover:scale-110 transition-transform duration-300`}>
                        <step.icon className="w-10 h-10 text-white" />
                      </div>
                      
                      {/* Step number */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border-2 border-gray-100">
                        <span className={`bg-gradient-to-br ${step.color} bg-clip-text text-transparent`}>
                          {index + 1}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl text-center mb-3 text-gray-900">{step.title}</h3>
                    <p className="text-center text-gray-600 mb-6">{step.description}</p>

                    {/* Details */}
                    <div className="space-y-2">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${step.color}`}></div>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
                    className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20"
                  >
                    <ArrowRight className="w-8 h-8 text-gray-400" />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Process flow visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 bg-gradient-to-r from-blue-50 via-purple-50 to-cyan-50 rounded-3xl p-8 border border-blue-100"
        >
          <div className="text-center">
            <h4 className="text-xl text-gray-900 mb-4">End-to-End Processing Time</h4>
            <div className="flex items-center justify-center gap-4">
              <div className="text-5xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                &lt; 100ms
              </div>
              <div className="text-left">
                <div className="text-gray-700">Average optimization time</div>
                <div className="text-sm text-gray-500">From data input to schedule output</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}