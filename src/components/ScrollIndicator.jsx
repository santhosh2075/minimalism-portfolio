import { HiArrowLongDown } from "react-icons/hi2";
import { motion } from "framer-motion";

function ScrollIndicator() {
  return (
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      className="
        hidden
        lg:flex
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        flex-col
        items-center
        gap-2
        text-[#6A2153]
      "
    >
      <span
        className="
          uppercase
          tracking-[6px]
          text-xs
          font-medium
        "
      >
        Scroll
      </span>

      <HiArrowLongDown size={28} />
    </motion.div>
  );
}

export default ScrollIndicator;