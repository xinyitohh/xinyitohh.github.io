import { FaLinkedin, FaGithub } from "react-icons/fa";

const LINKS = [["Experience", "experience"], ["Projects", "projects"], ["Contact", "contact"]];

const Navbar = () => (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between gap-3">
            <a href="#" className="font-semibold text-gray-900 tracking-tight whitespace-nowrap">Toh Xin Yi</a>
            <div className="flex items-center gap-4 sm:gap-6">
                {LINKS.map(([label, id]) => (
                    <a key={id} href={`#${id}`} className="py-1.5 text-[13px] sm:text-sm text-gray-600 hover:text-gray-900 transition-colors">
                        {label}
                    </a>
                ))}
                <div className="hidden sm:flex items-center gap-4 text-xl text-gray-400">
                    <a href="https://www.linkedin.com/in/toh-xin-yi-" target="_blank" rel="noopener noreferrer"
                        aria-label="LinkedIn" className="hover:text-blue-500 transition-colors">
                        <FaLinkedin />
                    </a>
                    <a href="https://github.com/xinyitohh" target="_blank" rel="noopener noreferrer"
                        aria-label="GitHub" className="hover:text-gray-900 transition-colors">
                        <FaGithub />
                    </a>
                </div>
            </div>
        </div>
    </nav>
);

export default Navbar;
