import { motion } from 'motion/react';
import { Code2, Database, Gauge, Layout, Cpu } from 'lucide-react';

export function TechStack() {
  const technologies = [
    {
      name: 'Python',
      description: 'Core optimization engine',
      icon: Code2,
      color: 'from-blue-400 to-blue-600',
      glow: 'shadow-blue-500/50'
    },
    {
      name: 'SimPy',
      description: 'Discrete event simulation',
      icon: Gauge,
      color: 'from-green-400 to-green-600',
      glow: 'shadow-green-500/50'
    },
    {
      name: 'PuLP',
      description: 'Linear programming solver',
      icon: Cpu,
      color: 'from-purple-400 to-purple-600',
      glow: 'shadow-purple-500/50'
    },
    {
      name: 'Streamlit',
      description: 'Interactive dashboard',
      icon: Layout,
      color: 'from-red-400 to-red-600',
      glow: 'shadow-red-500/50'
    },
    {
      name: 'MongoDB',
      description: 'Patient data storage',
      icon: Database,
      color: 'from-teal-400 to-teal-600',
      glow: 'shadow-teal-500/50'
    },
    {
      name: 'React',
      description: 'Modern UI framework',
      icon: Code2,
      color: 'from-cyan-400 to-cyan-600',
      glow: 'shadow-cyan-500/50'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 mb-4">
            Technology Stack
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Powered by
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Cutting-Edge Technology
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Enterprise-grade tools and frameworks for maximum reliability and performance
          </p>
        </motion.div>

        {/* Tech cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600 transition-all duration-300 overflow-hidden shadow-lg hover:${tech.glow} hover:shadow-2xl`}>
                {/* Animated gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Glowing icon */}
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${tech.color} shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <tech.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl text-white mb-2">{tech.name}</h3>
                  <p className="text-gray-400 text-sm">{tech.description}</p>
                </div>

                {/* Neon glow effect */}
                <div className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br ${tech.color} rounded-full filter blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integration showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 lg:p-12 border border-gray-700 shadow-2xl"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl text-white mb-4">Seamless Integration</h3>
              <p className="text-gray-400 mb-6">
                Our tech stack is designed for easy integration with existing hospital management systems, EMRs, and third-party healthcare platforms.
              </p>
              <div className="space-y-3">
                {['RESTful API endpoints', 'HL7 FHIR compatibility', 'Real-time WebSocket updates', 'Cloud-native architecture'].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"></div>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-700 font-mono text-sm">
                <div className="text-green-400 mb-2">// Quick API Example</div>
                <div className="text-gray-400">
                  <span className="text-purple-400">const</span> schedule = <span className="text-blue-400">await</span> fetch(
                </div>
                <div className="text-gray-400 pl-4">
                  <span className="text-orange-400">'api/optimize'</span>,
                </div>
                <div className="text-gray-400 pl-4">
                  {'{'} <span className="text-purple-400">method:</span> <span className="text-orange-400">'POST'</span> {'}'}
                </div>
                <div className="text-gray-400">);</div>
                <div className="mt-3 text-green-400">// Returns optimized schedule</div>
                <div className="mt-1 text-gray-400">
                  <span className="text-purple-400">console</span>.log(schedule);
                </div>
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl filter blur-2xl opacity-20"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
