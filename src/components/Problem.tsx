import { motion } from 'motion/react';
import { Clock, Users, TrendingDown, AlertCircle } from 'lucide-react';

export function Problem() {
  const problems = [
    {
      icon: Users,
      title: 'Overcrowded Waiting Rooms',
      description: 'Patients wait for hours in congested areas, leading to frustration and poor experience.',
      stat: '3-4 hours',
      statLabel: 'Average Wait',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: TrendingDown,
      title: 'Underutilized Doctors',
      description: 'Inefficient scheduling results in uneven workload distribution and wasted resources.',
      stat: '35%',
      statLabel: 'Idle Time',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      icon: Clock,
      title: 'Long Wait Times',
      description: 'Unpredictable delays cause patient dissatisfaction and hospital reputation damage.',
      stat: '2x longer',
      statLabel: 'Than Expected',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: AlertCircle,
      title: 'Emergency Delays',
      description: 'Critical cases don\'t get prioritized properly, risking patient safety and outcomes.',
      stat: '40%',
      statLabel: 'Delayed Cases',
      color: 'from-pink-500 to-red-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-100 rounded-full filter blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-red-100 text-red-700 mb-4">
            The Problem
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Healthcare is Struggling with
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Inefficiency & Long Waits
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Traditional scheduling methods can't handle modern hospital complexity, leading to poor outcomes for everyone.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className="relative h-full bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Gradient accent */}
                <div className={`absolute top-0 left-0 w-full h-1 rounded-t-3xl bg-gradient-to-r ${problem.color}`}></div>
                
                <div className="flex items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <problem.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl mb-3 text-gray-900">{problem.title}</h3>
                    <p className="text-gray-600 mb-4">{problem.description}</p>
                    
                    <div className="flex items-baseline gap-2">
                      <span className={`text-3xl bg-gradient-to-r ${problem.color} bg-clip-text text-transparent`}>
                        {problem.stat}
                      </span>
                      <span className="text-sm text-gray-500">{problem.statLabel}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-12 bg-gradient-to-r from-red-50 to-orange-50 rounded-3xl p-8 border border-red-100"
        >
          <div className="text-center">
            <p className="text-2xl text-gray-900 mb-2">
              The cost of inefficiency:
            </p>
            <p className="text-4xl bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              $4.3B lost annually in US hospitals alone
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
