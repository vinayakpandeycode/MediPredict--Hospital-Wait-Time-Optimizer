import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { TrendingDown, TrendingUp, Star, Clock } from "lucide-react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { month: "Jan", before: 240, after: 120 },
  { month: "Feb", before: 250, after: 115 },
  { month: "Mar", before: 235, after: 110 },
  { month: "Apr", before: 245, after: 105 },
  { month: "May", before: 255, after: 100 },
  { month: "Jun", before: 240, after: 95 },
];

function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function ResultsSection() {
  return (
    <section className="py-24 px-6 relative bg-gradient-to-br from-blue-50 via-white to-cyan-50">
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
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-700">Impact & Results</span>
          </div>
          <h2 className="text-5xl text-slate-900">
            Proven{" "}
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Results
            </span>
          </h2>
          <p className="text-xl text-slate-600">
            Real impact on hospital efficiency and patient satisfaction
          </p>
        </motion.div>

        {/* Stats cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: TrendingDown,
              metric: "40-50",
              suffix: "%",
              label: "Less Waiting Time",
              description: "Average reduction across all departments",
              color: "from-blue-500 to-cyan-500",
              bgColor: "bg-blue-50",
            },
            {
              icon: TrendingUp,
              metric: "15-20",
              suffix: "%",
              label: "More Doctor Efficiency",
              description: "Optimized workload distribution",
              color: "from-purple-500 to-pink-500",
              bgColor: "bg-purple-50",
            },
            {
              icon: Star,
              metric: "5",
              suffix: "★",
              label: "Patient Satisfaction",
              description: "Improved experience ratings",
              color: "from-amber-500 to-orange-500",
              bgColor: "bg-amber-50",
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group"
            >
              <div className="relative rounded-3xl bg-white border border-slate-200 p-8 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
                {/* Background decoration */}
                <div className={`absolute top-0 right-0 w-32 h-32 ${stat.bgColor} rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity`} />
                
                <div className="relative space-y-6">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} p-4 shadow-lg`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="w-full h-full text-white" strokeWidth={2} />
                  </motion.div>

                  {/* Metric */}
                  <div>
                    <div className={`text-5xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                      <AnimatedCounter end={parseInt(stat.metric.split('-')[0])} />
                      {stat.metric.includes('-') && `-${stat.metric.split('-')[1]}`}
                      {stat.suffix}
                    </div>
                    <h3 className="text-xl text-slate-900 mb-2">
                      {stat.label}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {stat.description}
                    </p>
                  </div>

                  {/* Progress bar */}
                  <motion.div
                    className="h-2 bg-slate-100 rounded-full overflow-hidden"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.3, duration: 1 }}
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Wait time comparison chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl"
          >
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-6 h-6 text-blue-600" />
                <h3 className="text-2xl text-slate-900">Wait Time Reduction</h3>
              </div>
              <p className="text-sm text-slate-600">Average minutes per patient (Before vs After)</p>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area type="monotone" dataKey="before" stroke="#ef4444" fillOpacity={1} fill="url(#colorBefore)" strokeWidth={2} />
                <Area type="monotone" dataKey="after" stroke="#06b6d4" fillOpacity={1} fill="url(#colorAfter)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>

            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-sm text-slate-600">Before MediPredict</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-500 rounded-full" />
                <span className="text-sm text-slate-600">After MediPredict</span>
              </div>
            </div>
          </motion.div>

          {/* Key metrics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              { label: "Total Patients Served", value: 15000, icon: "👥" },
              { label: "Hospitals Using MediPredict", value: 12, icon: "🏥" },
              { label: "Hours Saved Annually", value: 50000, icon: "⏰" },
              { label: "Cost Reduction", value: 30, suffix: "%", icon: "💰" },
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{metric.icon}</div>
                    <div>
                      <div className="text-sm text-slate-600 mb-1">{metric.label}</div>
                      <div className="text-3xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        <AnimatedCounter end={metric.value} suffix={metric.suffix || ""} />
                        {metric.value >= 1000 && !metric.suffix && "+"}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
