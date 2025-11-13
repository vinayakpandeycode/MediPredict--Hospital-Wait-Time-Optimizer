import { motion } from 'motion/react';
import { Linkedin, Github, Mail } from 'lucide-react';

export function Team() {
  const team = [
    {
      name: 'Ashish',
      role: 'AI & Optimization Lead',
      description: 'Expert in machine learning, queuing theory, and algorithm optimization',
      gradient: 'from-blue-500 to-cyan-500',
      image: 'https://images.unsplash.com/photo-1758520144587-3ac9072573c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwcHJvZmVzc2lvbmFsJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MzAyODUwOXww&ixlib=rb-4.1.0&q=80&w=400'
    },
    {
      name: 'Vinayak',
      role: 'Backend & Integration',
      description: 'Full-stack developer specializing in Python, databases, and system integration',
      gradient: 'from-purple-500 to-pink-500',
      image: 'https://images.unsplash.com/photo-1758520144587-3ac9072573c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwcHJvZmVzc2lvbmFsJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MzAyODUwOXww&ixlib=rb-4.1.0&q=80&w=400'
    },
    {
      name: 'Shifa',
      role: 'UI Dashboard Designer',
      description: 'UX/UI specialist focused on creating intuitive healthcare interfaces',
      gradient: 'from-teal-500 to-green-500',
      image: 'https://images.unsplash.com/photo-1758520144587-3ac9072573c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwcHJvZmVzc2lvbmFsJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MzAyODUwOXww&ixlib=rb-4.1.0&q=80&w=400'
    },
    {
      name: 'Aditi',
      role: 'Research & Analysis',
      description: 'Healthcare researcher with expertise in hospital operations and data analysis',
      gradient: 'from-orange-500 to-red-500',
      image: 'https://images.unsplash.com/photo-1758520144587-3ac9072573c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwcHJvZmVzc2lvbmFsJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MzAyODUwOXww&ixlib=rb-4.1.0&q=80&w=400'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 mb-4">
            Our Team
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Meet the Minds Behind
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              MediPredict
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A diverse team of AI experts, engineers, and healthcare professionals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                {/* Gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-br ${member.gradient} opacity-10`}></div>
                
                <div className="relative">
                  {/* Avatar */}
                  <div className="w-24 h-24 mx-auto mb-4 rounded-2xl overflow-hidden bg-gray-200 group-hover:scale-105 transition-transform duration-300">
                    <div className={`w-full h-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-3xl`}>
                      {member.name[0]}
                    </div>
                  </div>

                  {/* Name and role */}
                  <h3 className="text-xl text-center mb-1 text-gray-900">{member.name}</h3>
                  <div className={`text-center mb-3 bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent`}>
                    {member.role}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 text-center mb-4">
                    {member.description}
                  </p>

                  {/* Social links */}
                  <div className="flex justify-center gap-3">
                    <button className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-blue-100 flex items-center justify-center transition-colors duration-300">
                      <Linkedin className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-900 flex items-center justify-center transition-colors duration-300">
                      <Github className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-blue-100 flex items-center justify-center transition-colors duration-300">
                      <Mail className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Hover effect */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${member.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 lg:p-12 shadow-2xl text-center"
        >
          <h3 className="text-3xl text-white mb-4">Built by Team SkillYug</h3>
          <p className="text-xl text-blue-100 mb-6 max-w-3xl mx-auto">
            We're on a mission to revolutionize healthcare operations through AI and intelligent automation. 
            Our team combines deep technical expertise with a passion for improving patient outcomes.
          </p>
          <div className="flex flex-wrap gap-6 justify-center text-blue-100">
            <div className="text-center">
              <div className="text-3xl text-white mb-1">50+</div>
              <div className="text-sm">Combined Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-white mb-1">10+</div>
              <div className="text-sm">Hospitals Consulted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-white mb-1">100K+</div>
              <div className="text-sm">Patients Impacted</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
