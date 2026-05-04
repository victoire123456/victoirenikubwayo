import { motion } from 'framer-motion'
import { FiBriefcase, FiBook, FiMapPin } from 'react-icons/fi'

const aboutInfo = [
  {
    icon: <FiBriefcase size={24} />,
    title: 'Experience',
    value: '3+ Years',
    desc: 'Professional Development'
  },
  {
    icon: <FiBook size={24} />,
    title: 'Education',
    value: 'ES Rubengera',
    desc: 'Software Development'
  },
  {
    icon: <FiMapPin size={24} />,
    title: 'Location',
    value: 'Karongi, Rwanda',
    desc: 'Rongi Sector'
  }
]

function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="w-full max-w-md mx-auto aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-2xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-6xl">
                  👨‍💻
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold">Full-Stack Developer & AI Engineer</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I am a passionate Full-Stack Software Developer with 3 years of experience. I studied Software Development at ES Rubengera in Rongi Sector, Karongi District. I have worked on more than 10 real-world projects in a software company.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I specialize in building scalable web applications, mobile apps, and intelligent systems using AI, Machine Learning, and Deep Learning. My passion lies in creating innovative solutions that solve real-world problems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {aboutInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-shadow text-center"
                >
                  <div className="text-blue-500 dark:text-blue-400 mb-2 flex justify-center">{info.icon}</div>
                  <h4 className="font-semibold text-sm text-gray-500 dark:text-gray-400">{info.title}</h4>
                  <p className="font-bold text-sm mt-1">{info.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{info.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
