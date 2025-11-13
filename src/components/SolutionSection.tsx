import { motion } from "motion/react";
import { Brain, Zap, Shield, BarChart3, Clock, Users2 } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "MediPredict AI Scheduler",
    description: "Advanced machine learning algorithms predict patient flow and optimize doctor scheduling in real-time.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Real-time Optimization",
    description: "Dynamic queue management that adapts to changing conditions and patient arrivals instantly.",
    gradient: "from-cyan-500 to-teal-500",
  },
  {
    icon: Shield,
    title: "Emergency Auto-Priority",
    description: "Intelligent triage system automatically prioritizes critical cases without manual intervention.",
    gradient: "from-teal-500 to-emerald-500",
  },
  {
    icon: BarChart3,
    title: "Fair Scheduling",
    description: "Ensures equitable distribution of patients across all doctors while maintaining efficiency.",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    icon: Clock,
    title: "Predictive Wait Times",
    description: "Accurate wait time estimates keep patients informed and reduce anxiety.",
    gradient: "from-indigo-600 to-purple-600",
  },
  {
    icon: Users2,
    title: "Resource Optimization",
    description: "Maximize utilization of medical staff and facilities while reducing operational costs.",
    gradient: "from-purple-600 to-pink-600",
  },
];

export function SolutionSection() {
  return (
    <section className="py-24 px-6 relative bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-green-700">The Solution</span>
          </div>
          <h2 className="text-5xl text-slate-900">
            Meet{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              MediPredict
            </span>
          </h2>
          <p className="text-xl text-slate-600">
            AI-powered hospital optimization that transforms patient experience and operational efficiency
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group"
            >
              <div className="relative h-full rounded-3xl bg-white/60 backdrop-blur-xl border border-white/80 p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                {/* Animated gradient background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  whileHover={{ scale: 1.05 }}
                />

                <div className="relative space-y-4">
                  {/* Animated icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 shadow-lg`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <feature.icon className="w-full h-full text-white" strokeWidth={2} />
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-xl text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Hover indicator */}
                  <motion.div
                    className={`h-1 bg-gradient-to-r ${feature.gradient} rounded-full`}
                    initial={{ width: 0 }}
                    whileInView={{ width: "30%" }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 p-12 overflow-hidden shadow-2xl">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
            </div>

            <div className="relative text-center text-white space-y-4">
              <h3 className="text-3xl">
                Ready to Transform Your Hospital?
              </h3>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Join leading healthcare institutions using AI to deliver better patient care
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <button className="px-8 py-3 rounded-xl bg-white text-blue-600 hover:bg-blue-50 transition-colors shadow-lg">
                  Schedule a Demo
                </button>
                <button className="px-8 py-3 rounded-xl bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/20 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
