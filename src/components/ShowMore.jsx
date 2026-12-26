import { LuChevronDown } from "react-icons/lu";

const ShowMore = ({ open, onToggle, more = "Show more", less = "Show less", controls }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-expanded={open}
    aria-controls={controls}
    className="inline-flex items-center gap-1 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
  >
    {open ? less : more}
    <LuChevronDown aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
  </button>
);

export default ShowMore;
