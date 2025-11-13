import { motion } from "motion/react";
import { Rocket, Code, TestTube, CheckCircle2 } from "lucide-react";

const roadmapPhases = [
  {
    month: "Month 1",
    title: "Prototype Development",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    tasks: [
      "Queue modeling with SimPy",
      "Basic LP optimization setup",
      "Initial dashboard mockups",
      "Core algorithm development",
    ],
    status: "completed",
  },
  {
    month: "Month 2",
    title: "Optimization & Integration",
    icon: Rocket,
    color: "from-purple-500 to-pink-500",
    tasks: [
      "Advanced LP solver tuning",
      "MongoDB integration",
      "Real-time data pipeline",
      "Performance optimization",
    ],
    status: "in-progress",
  },
  {
    month: "Month 3",
    title: "Pilot Testing",
    icon: TestTube,
    color: "from-teal-500 to-emerald-500",
    tasks: [
      "Hospital partner onboarding",
      "Live testing & feedback",
      "UI/UX refinements",
      "Production deployment",
    ],
    status: "planned",
  },
];

export function RoadmapSection() {
  return (
    <section className="py-24 px-6 relative bg-slate-900 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.1),transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <Rocket className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">Implementation Plan</span>
          </div>
          <h2 className="text-5xl text-white">
            3-Month{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Roadmap
            </span>
          </h2>
          <p className="text-xl text-slate-400">
            From concept to production in 90 days
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-emerald-500/50 hidden lg:block" />

          <div className="space-y-16">
            {roadmapPhases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${phase.color} p-1 shadow-2xl`}
                  >
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                      <phase.icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>

                {/* Content - left or right based on index */}
                <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:pl-16 lg:col-start-2'}`}>
                  <div className={`inline-block ${index % 2 === 0 ? 'lg:float-right' : ''}`}>
                    {/* Month badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.1 }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${phase.color} mb-4`}
                    >
                      <span className="text-sm text-white">{phase.month}</span>
                      {phase.status === "completed" && (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      )}
                      {phase.status === "in-progress" && (
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      )}
                    </motion.div>

                    <h3 className="text-3xl text-white mb-4">{phase.title}</h3>
                  </div>
                </div>

                {/* Tasks card */}
                <div className={`${index % 2 === 0 ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.2, duration: 0.6 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-2xl hover:bg-white/10 transition-all duration-300"
                  >
                    <ul className="space-y-4">
                      {phase.tasks.map((task, taskIndex) => (
                        <motion.li
                          key={taskIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + 0.3 + taskIndex * 0.1 }}
                          className="flex items-start gap-3 text-slate-300"
                        >
                          <div className={`mt-1 w-6 h-6 rounded-lg bg-gradient-to-br ${phase.color} flex items-center justify-center flex-shrink-0`}>
                            {phase.status === "completed" ? (
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            ) : phase.status === "in-progress" && taskIndex < 2 ? (
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            ) : (
                              <div className="w-2 h-2 bg-white rounded-full" />
                            )}
                          </div>
                          <span className={phase.status === "completed" || (phase.status === "in-progress" && taskIndex < 2) ? "line-through text-slate-500" : ""}>
                            {task}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Progress bar */}
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-slate-400">Progress</span>
                        <span className="text-xs text-slate-400">
                          {phase.status === "completed" ? "100%" : phase.status === "in-progress" ? "50%" : "0%"}
                        </span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${phase.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ 
                            width: phase.status === "completed" ? "100%" : phase.status === "in-progress" ? "50%" : "0%" 
                          }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + 0.5, duration: 1 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-2xl hover:shadow-purple-500/50 transition-shadow">
            <Rocket className="w-6 h-6" />
            <div className="text-left">
              <div className="text-sm opacity-90">On Track for Launch</div>
              <div className="text-xl">Q1 2025 Production Ready</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
