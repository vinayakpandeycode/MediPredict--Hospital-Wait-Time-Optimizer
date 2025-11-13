import { motion } from 'motion/react';
import { TrendingDown, TrendingUp, Star, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

function AnimatedCounter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * (end - startValue) + startValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => setIsVisible(true)}
    >
      {count}{suffix}
    </motion.div>
  );
}

export function Results() {
  const metrics = [
    {
      icon: TrendingDown,
      value: 45,
      suffix: '%',
      label: 'Reduction in Wait Time',
      description: 'Average patient wait time decreased from 3.5 hours to 1.9 hours',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      icon: TrendingUp,
      value: 18,
      suffix: '%',
      label: 'Doctor Efficiency Increase',
      description: 'More patients served per day with better workload distribution',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Star,
      value: 5,
      suffix: '★',
      label: 'Patient Satisfaction',
      description: 'Average rating improved from 3.2 to 4.8 stars',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50'
    },
    {
      icon: Clock,
      value: 32,
      suffix: 'min',
      label: 'Average Wait Time',
      description: 'Down from 98 minutes in traditional scheduling',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    }
  ];

  const testimonials = [
    {
      quote: "MediPredict transformed our emergency department. Wait times are down significantly and patient satisfaction has never been higher.",
      author: "Dr. Sarah Chen",
      role: "Chief of Emergency Medicine",
      hospital: "Metro General Hospital"
    },
    {
      quote: "The AI-powered scheduling is incredibly accurate. It's like having a dedicated optimization team working 24/7.",
      author: "James Wilson",
      role: "Hospital Administrator",
      hospital: "Central City Medical Center"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-200 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 mb-4">
            Real Results
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Proven Impact on
            </span>
            <br />
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Hospital Operations
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Data from our pilot implementations across multiple healthcare facilities
          </p>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className={`relative bg-gradient-to-br ${metric.bgColor} rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden`}>
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <metric.icon className="w-6 h-6 text-white" />
                </div>

                {/* Value */}
                <div className={`text-5xl mb-2 bg-gradient-to-br ${metric.color} bg-clip-text text-transparent`}>
                  <AnimatedCounter end={metric.value} suffix={metric.suffix} />
                </div>

                {/* Label */}
                <div className="text-gray-900 mb-2">{metric.label}</div>

                {/* Description */}
                <p className="text-sm text-gray-600">{metric.description}</p>

                {/* Decorative element */}
                <div className={`absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br ${metric.color} rounded-full filter blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl mb-16 border border-gray-100"
        >
          <h3 className="text-3xl text-center mb-8 text-gray-900">Before vs After MediPredict</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
              <div className="text-xl text-red-700 mb-4">❌ Traditional Scheduling</div>
              <div className="space-y-3">
                {[
                  { label: 'Average wait time', value: '3.5 hours' },
                  { label: 'Patient satisfaction', value: '3.2/5.0' },
                  { label: 'Doctor idle time', value: '35%' },
                  { label: 'Emergency delays', value: '45 min' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-gray-700">{item.label}</span>
                    <span className="text-red-700">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* After */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
              <div className="text-xl text-green-700 mb-4">✅ With MediPredict AI</div>
              <div className="space-y-3">
                {[
                  { label: 'Average wait time', value: '1.9 hours' },
                  { label: 'Patient satisfaction', value: '4.8/5.0' },
                  { label: 'Doctor idle time', value: '12%' },
                  { label: 'Emergency delays', value: '8 min' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-gray-700">{item.label}</span>
                    <span className="text-green-700">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-lg border border-blue-100"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
              
              <div>
                <div className="text-gray-900">{testimonial.author}</div>
                <div className="text-sm text-gray-600">{testimonial.role}</div>
                <div className="text-sm text-blue-600">{testimonial.hospital}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
