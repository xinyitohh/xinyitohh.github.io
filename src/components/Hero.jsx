import pic2 from "/assets/toh_xin_yi_3.jpeg";
import { HERO_CONTENT } from "../constants/index";

const Hero = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-12 lg:py-24">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <p className="text-sm font-medium text-indigo-500 uppercase tracking-widest mb-4">
            Fullstack Developer
          </p>
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            Hi, I&apos;m Xin Yi
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
            {HERO_CONTENT}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
            <a
              href="#contact"
              onClick={handleContactClick}
              className="px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
            >
              Get in touch
            </a>
            <a
              href="/Toh_Xin_Yi_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-gray-400 transition-colors"
            >
              View CV
            </a>
            <a
              href="https://github.com/xinyitohh"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-gray-400 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
        <div className="flex-shrink-0">
          <img
            src={pic2}
            alt="Toh Xin Yi"
            className="w-40 h-40 lg:w-56 lg:h-56 rounded-full object-cover ring-4 ring-indigo-100"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
