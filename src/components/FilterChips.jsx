import { motion } from "framer-motion";

const FilterChips = ({ options, selected, onChange }) => {
  return (
    <div className="filter-chips-wrap">
      <div className="filter-chips">
        {options.map((opt) => (
          <button
            key={opt}
            className={`filter-chip ${selected === opt ? "active" : ""}`}
            onClick={() => onChange(opt)}
          >
            {selected === opt && (
              <motion.div
                layoutId="chip-bg"
                className="chip-active-bg"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="chip-label">{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterChips;
