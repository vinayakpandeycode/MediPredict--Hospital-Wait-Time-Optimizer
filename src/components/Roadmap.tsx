import { motion } from 'motion/react';
import { Rocket, Wrench, TestTube, CheckCircle } from 'lucide-react';

export function Roadmap() {
  const phases = [
    {
      month: 'Month 1',
      title: 'Prototype Development',
      icon: Rocket,
      color: 'from-blue-500 to-cyan-500',
      tasks: [
        'Core algorithm development',
        'Basic UI/UX design',
        'Queue simulation setup',
        'Initial data modeling'
      ],
      status: 'completed'
    },
    {
      month: 'Month 2',
      title: 'Optimization & Testing',
      icon: Wrench,
      color: 'from-purple-500 to-pink-500',
      tasks: [
        'Linear programming integration',
        'Performance optimization',
        'Edge case handling',
        'Dashboard development'
      ],
      status: 'in-progress'
    },
    {
      month: 'Month 3',
      title: 'Pilot Testing',
      icon: TestTube,
      color: 'from-orange-500 to-red-500',
      tasks: [
        'Hospital deployment',
        'Real-world data collection',
        'User feedback integration',
        'Final refinements'
      ],
      status: 'upcoming'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 mb-4">
            Implementation Timeline
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              3-Month
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Implementation Roadmap
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to deployment in just 90 days
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-orange-200"></div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="hidden lg:flex absolute top-20 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-4 border-current shadow-lg z-10"
                  style={{ color: `rgb(${index === 0 ? '59, 130, 246' : index === 1 ? '168, 85, 247' : '249, 115, 22'})` }}
                ></div>

                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${phase.color} shadow-lg mb-4`}>
                      <phase.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="text-sm text-gray-500 mb-2">{phase.month}</div>
                    <h3 className="text-2xl text-gray-900 mb-2">{phase.title}</h3>
                    
                    {/* Status badge */}
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                      phase.status === 'completed' ? 'bg-green-100 text-green-700' :
                      phase.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {phase.status === 'completed' && <CheckCircle className="w-4 h-4" />}
                      {phase.status === 'in-progress' && (
                        <div className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                        </div>
                      )}
                      <span className="capitalize">{phase.status.replace('-', ' ')}</span>
                    </div>
                  </div>

                  {/* Tasks */}
                  <div className="space-y-3">
                    {phase.tasks.map((task, taskIdx) => (
                      <div key={taskIdx} className="flex items-start gap-3">
                        <div className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${phase.color} flex-shrink-0`}></div>
                        <span className="text-gray-700">{task}</span>
                      </div>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-sm bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                        {phase.status === 'completed' ? '100%' : phase.status === 'in-progress' ? '60%' : '0%'}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ 
                          width: phase.status === 'completed' ? '100%' : phase.status === 'in-progress' ? '60%' : '0%' 
                        }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                        className={`h-full bg-gradient-to-r ${phase.color} rounded-full`}
                      ></motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Next steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 lg:p-12 text-center shadow-2xl"
        >
          <h3 className="text-3xl text-white mb-4">Ready to Transform Your Hospital?</h3>
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Join our pilot program and be among the first to experience AI-powered scheduling
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors duration-300 shadow-lg">
              Request Demo
            </button>
            <button className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-xl hover:bg-white/20 transition-colors duration-300">
              Download Whitepaper
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
