import { useId } from "react";
import { EXPERIENCES } from "../constants";
import { useExpand } from "../lib/useExpand";
import ShowMore from "./ShowMore";

const PREVIEW = 3;

const Points = ({ items }) => (
    <ul className="list-disc pl-4 space-y-1.5 text-gray-600 text-sm leading-relaxed marker:text-gray-300">
        {items.map((point) => <li key={point}>{point}</li>)}
    </ul>
);

// `points` are the short version. `highlights` (grouped points) replace them once opened;
// without highlights, opening simply shows the remaining points.
const ExperienceItem = ({ experience, accent }) => {
    const { open, toggle, ref } = useExpand();
    const id = useId();
    const { role, company, year, description, points = [], highlights, technologies = [] } = experience;
    const canExpand = Boolean(highlights) || points.length > PREVIEW;

    return (
        <div ref={ref} className="relative pl-8 pb-10 last:pb-0 scroll-mt-20">
            <div className={`absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 border-white ring-2 ${accent ? 'bg-indigo-500 ring-indigo-200' : 'bg-gray-400 ring-gray-200'}`} />
            <div className="absolute left-[5px] top-4 bottom-0 w-px bg-gray-100" />
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 mb-1">
                <h4 className="font-semibold text-gray-900">{role}</h4>
                <span className="hidden sm:inline text-gray-300 mx-1">·</span>
                <span className="text-gray-600 text-sm">{company}</span>
            </div>
            <p className="text-xs text-gray-500 mb-3">{year ?? "Part-time"}</p>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">{description}</p>
            <div id={id}>
                {open && highlights
                    ? highlights.map((group) => (
                        <div key={group.title} className="mb-4">
                            <h5 className="text-sm font-semibold text-gray-800 mb-1.5">{group.title}</h5>
                            <Points items={group.points} />
                        </div>
                    ))
                    : points.length > 0 && <Points items={open ? points : points.slice(0, PREVIEW)} />}
            </div>
            {canExpand && <ShowMore open={open} onToggle={toggle} controls={id} />}
            {technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                    {technologies.map((tech) => (
                        <span key={tech} className="px-2.5 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                            {tech}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};

const Group = ({ title, items, accent }) => (
    <div className="mb-10 last:mb-0">
        <h3 className={`text-xs font-semibold uppercase tracking-widest mb-6 ${accent ? 'text-indigo-500' : 'text-gray-500'}`}>
            {title}
        </h3>
        {items.map((exp) => (
            <ExperienceItem key={exp.company} experience={exp} accent={accent} />
        ))}
    </div>
);

const Experience = () => (
    <section id="experience" className="max-w-4xl mx-auto px-6 py-12 sm:py-16 border-t border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Experience</h2>
        <Group title="Work Experience" items={EXPERIENCES.filter(e => e.type === 'work')} accent />
        <Group title="Part-time Experience" items={EXPERIENCES.filter(e => e.type === 'other')} />
    </section>
);

export default Experience;
