import { motion } from "motion/react";
import { Users, Clock, TrendingDown, AlertCircle } from "lucide-react";

const problems = [
  {
    icon: Users,
    title: "Overcrowded Waiting Rooms",
    description: "Patients wait for hours in crowded spaces, leading to frustration and poor experience.",
    stat: "3-4 hours",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: Clock,
    title: "Long Wait Times",
    description: "Inefficient scheduling results in unpredictable and extended waiting periods.",
    stat: "200+ mins",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: TrendingDown,
    title: "Underutilized Doctors",
    description: "Poor distribution of patients leads to some doctors being idle while others are overwhelmed.",
    stat: "40% idle",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: AlertCircle,
    title: "Emergency Case Delays",
    description: "Critical cases get delayed due to lack of dynamic prioritization systems.",
    stat: "High risk",
    color: "from-red-600 to-red-500",
  },
];

export function ProblemSection() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-200">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span className="text-sm text-red-700">The Problem</span>
          </div>
          <h2 className="text-5xl text-slate-900">
            Healthcare is Facing a{" "}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Critical Challenge
            </span>
          </h2>
          <p className="text-xl text-slate-600">
            Hospital inefficiencies are costing time, money, and patient satisfaction
          </p>
        </motion.div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="relative h-full rounded-2xl bg-white border border-slate-200 p-6 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${problem.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative space-y-4">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${problem.color} p-3 shadow-lg`}>
                    <problem.icon className="w-full h-full text-white" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-lg text-slate-900">
                      {problem.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {problem.description}
                    </p>
                  </div>

                  {/* Stat badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${problem.color} bg-opacity-10`}>
                    <span className={`text-sm bg-gradient-to-r ${problem.color} bg-clip-text text-transparent`}>
                      {problem.stat}
                    </span>
                  </div>
                </div>

                {/* Decorative element */}
                <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-slate-100 to-transparent rounded-full blur-2xl opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-xl">
            <div className="text-3xl">⚠️</div>
            <div className="text-left">
              <div className="text-2xl">$4.3 Billion</div>
              <div className="text-sm text-slate-300">Lost annually due to hospital inefficiencies</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
