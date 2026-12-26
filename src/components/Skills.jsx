import { SKILLS, CERTIFICATIONS } from "../constants/index";
import { ICON_MAP } from "../constants/skillIcons";

const SkillPill = ({ name }) => {
  const IconComponent = ICON_MAP[name];
  return (
    <span className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-700 font-medium">
      {IconComponent && <IconComponent size={16} />}
      {name}
    </span>
  );
};

const Skills = () => (
  <section id="skills" className="max-w-4xl mx-auto px-6 py-12 sm:py-16 border-t border-gray-100">
    <h2 className="text-2xl font-bold text-gray-900 mb-10">Skills</h2>
    <div className="space-y-5">
      {Object.entries(SKILLS).map(([category, items]) => (
        <div key={category} className="flex flex-col sm:flex-row gap-3">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest sm:w-44 sm:flex-shrink-0 pt-1.5">
            {category}
          </span>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {items.map((skill) => (
              <SkillPill key={skill} name={skill} />
            ))}
          </div>
        </div>
      ))}
      <div className="flex flex-col sm:flex-row gap-3">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest sm:w-44 sm:flex-shrink-0 pt-1.5">
          Certification
        </span>
        {CERTIFICATIONS.map((cert) => (
          <a
            key={cert.name}
            href={cert.badgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-2.5 hover:border-gray-400 transition-colors"
          >
            <img src={cert.badgeImg} alt="" className="w-10 h-10 object-contain" />
            <span className="text-sm font-medium text-gray-900">
              {cert.name}
              <span className="block text-xs font-normal text-gray-500">Issued {cert.issued}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
