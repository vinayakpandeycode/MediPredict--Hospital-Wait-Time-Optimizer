import { motion } from "motion/react";
import { Database, Cpu, BarChart3, Monitor, ArrowRight } from "lucide-react";

const architectureSteps = [
  {
    icon: Database,
    title: "Data Input",
    items: ["Patient Queue", "Doctor Availability", "Priority Levels", "Historical Data"],
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Cpu,
    title: "Queue Model",
    items: ["SimPy Simulation", "M/M/c Queue", "Real-time Updates", "Event Processing"],
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: BarChart3,
    title: "LP Optimizer",
    items: ["PuLP Solver", "Constraint Optimization", "Resource Allocation", "Fair Distribution"],
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: Monitor,
    title: "Dashboard UI",
    items: ["Real-time Viz", "Wait Time Display", "Admin Controls", "Patient Notifications"],
    color: "from-teal-500 to-teal-600",
  },
];

export function ArchitectureDiagram() {
  return (
    <section className="py-24 px-6 relative bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200">
            <Cpu className="w-4 h-4 text-indigo-600" />
            <span className="text-sm text-indigo-700">System Architecture</span>
          </div>
          <h2 className="text-5xl text-slate-900">
            How{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Everything Connects
            </span>
          </h2>
          <p className="text-xl text-slate-600">
            A seamless data pipeline from input to intelligent optimization
          </p>
        </motion.div>

        {/* Architecture flow */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 via-cyan-200 to-teal-200 hidden lg:block" />

          <div className="grid lg:grid-cols-4 gap-8 relative">
            {architectureSteps.map((step, index) => (
              <div key={index} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="relative"
                >
                  {/* Card */}
                  <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl hover:shadow-2xl transition-all duration-500 group">
                    {/* Icon header */}
                    <div className="flex items-center gap-4 mb-6">
                      <motion.div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} p-4 shadow-lg relative`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <step.icon className="w-full h-full text-white" strokeWidth={2} />
                        
                        {/* Pulse effect */}
                        <motion.div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color}`}
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      </motion.div>

                      <div>
                        <div className="text-sm text-slate-500 mb-1">Step {index + 1}</div>
                        <h3 className="text-xl text-slate-900">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Items list */}
                    <ul className="space-y-3">
                      {step.items.map((item, itemIndex) => (
                        <motion.li
                          key={itemIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.15 + itemIndex * 0.1 }}
                          className="flex items-start gap-3 text-sm text-slate-600"
                        >
                          <div className={`mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${step.color} flex-shrink-0`} />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Bottom gradient line */}
                    <motion.div
                      className={`mt-6 h-1 bg-gradient-to-r ${step.color} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.4, duration: 0.6 }}
                    />
                  </div>
                </motion.div>

                {/* Arrow connector */}
                {index < architectureSteps.length - 1 && (
                  <div className="absolute top-24 -right-4 hidden lg:block z-10">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.3 }}
                      className="w-8 h-8 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center shadow-lg"
                    >
                      <ArrowRight className="w-4 h-4 text-slate-600" />
                    </motion.div>
                  </div>
                )}

                {/* Mobile arrow */}
                {index < architectureSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                    className="lg:hidden flex justify-center my-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                      <ArrowRight className="w-5 h-5 text-white rotate-90" />
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Data flow visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-10 relative overflow-hidden">
            {/* Animated background lines */}
            <div className="absolute inset-0 opacity-10">
              <motion.div
                className="absolute inset-0"
                style={{
                  backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)`,
                }}
                animate={{
                  backgroundPosition: ['0px 0px', '0px 40px'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </div>

            <div className="relative text-center space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  <span className="text-sm text-white">Real-time Data Flow</span>
                </div>
              </div>
              
              <h3 className="text-3xl text-white max-w-3xl mx-auto">
                End-to-end pipeline processing thousands of data points every second
              </h3>

              {/* Flow indicators */}
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                {["MongoDB", "SimPy Engine", "PuLP Solver", "React Dashboard"].map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                    <span className="text-sm text-slate-300">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
