import { useState } from 'react'
import './Skills.css'

const skillCategories = [
  {
    title: 'Coding Languages',
    skills: ['C++', 'Java', 'Python'],
    icon: '💻',
  },
  {
    title: 'Soft Skills',
    skills: ['Problem Solving', 'Team Collaboration', 'Agile/Scrum', 'Technical Writing'],
    icon: '🤝',
  },
]

function Skills() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section className="skills-page">
      <h1>Skills & Expertise</h1>
      <p className="skills-intro">
        A comprehensive toolkit honed through years of hands-on development and continuous learning.
      </p>
      <div className="skills-container">
        <div className="skills-tabs">
          {skillCategories.map((cat, index) => (
            <button
              key={cat.title}
              className={`skill-tab ${activeCategory === index ? 'active' : ''}`}
              onClick={() => setActiveCategory(index)}
            >
              <span className="tab-icon">{cat.icon}</span>
              {cat.title}
            </button>
          ))}
        </div>
        <div className="skills-content">
          <div className="skill-grid">
            {skillCategories[activeCategory].skills.map((skill) => (
              <div key={skill} className="skill-item">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
