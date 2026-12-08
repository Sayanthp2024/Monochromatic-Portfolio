import { AnimatePresence, motion } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { scrollToTarget } from '../utils/scroll';

export default function BackToTop({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          id="topBtn"
          aria-label="Back to top"
          data-cursor-label="TOP"
          onClick={() => scrollToTarget(0)}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.88)' }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.22 }}
          className="top-btn"
        >
          <ChevronUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
