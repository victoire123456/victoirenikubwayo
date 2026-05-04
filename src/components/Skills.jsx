import { motion } from 'framer-motion'
import * as Si from 'react-icons/si'
import * as Fa from 'react-icons/fa'

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Fa.FaCode size={28} />,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'JavaScript', icon: <Si.SiJavascript size={32} />, color: 'text-yellow-500' },
      { name: 'HTML5', icon: <Si.SiHtml5 size={32} />, color: 'text-orange-500' },
      { name: 'CSS3', icon: <Si.SiCss size={32} />, color: 'text-blue-500' },
      { name: 'React.js', icon: <Si.SiReact size={32} />, color: 'text-cyan-400' },
      { name: 'Vue.js', icon: <Si.SiVuedotjs size={32} />, color: 'text-green-500' },
      { name: 'Tailwind CSS', icon: <Si.SiTailwindcss size={32} />, color: 'text-teal-400' },
    ]
  },
  {
    title: 'Backend Development',
    icon: <Fa.FaServer size={28} />,
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Node.js', icon: <Si.SiNodedotjs size={32} />, color: 'text-green-600' },
      { name: 'Express.js', icon: <Si.SiExpress size={32} />, color: 'text-gray-800 dark:text-gray-200' },
      { name: 'Python', icon: <Si.SiPython size={32} />, color: 'text-blue-500' },
      { name: 'PHP', icon: <Si.SiPhp size={32} />, color: 'text-purple-500' },
    ]
  },
  {
    title: 'AI & Mobile',
    icon: <Fa.FaBrain size={28} />,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Machine Learning', icon: <Fa.FaBrain size={32} />, color: 'text-purple-500' },
      { name: 'Deep Learning', icon: <Fa.FaBrain size={32} />, color: 'text-pink-500' },
      { name: 'AI Systems', icon: <Fa.FaBrain size={32} />, color: 'text-red-500' },
      { name: 'Mobile Apps', icon: <Fa.FaMobileAlt size={32} />, color: 'text-indigo-500' },
    ]
  }
]

function Skills() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto" />
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-all duration-300 text-center group cursor-pointer"
                  >
                    <div className={`mb-3 flex justify-center ${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                      {skill.icon}
                    </div>
                    <p className="text-sm font-medium">{skill.name}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
