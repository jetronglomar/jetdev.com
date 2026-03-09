export default function Skills() {
  const groups = [
    {
      label: 'Languages',
      items: ['JavaScript', 'TypeScript', 'PHP', 'Java', 'Python', 'Swift'],
    },
    {
      label: 'Frameworks & Libraries',
      items: ['React', 'Vue.js', 'Laravel', 'ASP.NET'],
    },
    {
      label: 'Mobile',
      items: ['Android', 'iOS'],
    },
    {
      label: 'Database',
      items: ['MySQL', 'MSSQL', 'SQLite'],
    },
    {
      label: 'Tools & Platforms',
      items: ['Git', 'WordPress', 'VS Code', 'Android Studio', 'Xcode'],
    },
  ]

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills & Technologies</h2>
      <div className="skills__grid">
        {groups.map((group) => (
          <div key={group.label} className="skills__group">
            <h3 className="skills__label">{group.label}</h3>
            <div className="skills__items">
              {group.items.map((item) => (
                <span key={item} className="skills__tag">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
