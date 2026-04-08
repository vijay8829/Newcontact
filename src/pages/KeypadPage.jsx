import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Delete, Phone } from "lucide-react";

const keys = [
  ["1", ""],  ["2", "ABC"],  ["3", "DEF"],
  ["4", "GHI"],["5", "JKL"],["6", "MNO"],
  ["7", "PQRS"],["8", "TUV"],["9", "WXYZ"],
  ["*", ""],  ["0", "+"],    ["#", ""],
];

const KeypadPage = () => {
  const [digits, setDigits] = useState("");

  const press = (d) => setDigits((p) => (p.length < 16 ? p + d : p));
  const del   = () => setDigits((p) => p.slice(0, -1));
  const call  = () => { if (digits) window.location.href = `tel:${digits}`; };

  /* format as we type */
  const formatted = digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim();

  return (
    <div className="keypad-screen">
      {/* Display */}
      <div className="keypad-display">
        <AnimatePresence mode="popLayout">
          {digits ? (
            <motion.p
              key="digits"
              className="keypad-number"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {formatted}
            </motion.p>
          ) : (
            <motion.p
              key="placeholder"
              className="keypad-placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Enter number
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Grid */}
      <div className="keypad-grid">
        {keys.map(([main, sub]) => (
          <motion.button
            key={main}
            className="keypad-key"
            onClick={() => press(main)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.88, backgroundColor: "rgba(99,102,241,0.18)" }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
          >
            <span className="key-main">{main}</span>
            {sub && <span className="key-sub">{sub}</span>}
          </motion.button>
        ))}
      </div>

      {/* Bottom row: delete + call */}
      <div className="keypad-bottom">
        <div className="keypad-spacer" />

        <motion.button
          className="keypad-call-btn"
          onClick={call}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          style={{ opacity: digits ? 1 : 0.35 }}
        >
          <Phone size={24} fill="white" />
        </motion.button>

        <div className="keypad-del-wrap">
          {digits && (
            <motion.button
              className="keypad-del-btn"
              onClick={del}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              whileTap={{ scale: 0.8 }}
            >
              <Delete size={20} />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
};

export default KeypadPage;
