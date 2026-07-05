import { HiArrowRight } from "react-icons/hi2";
import { motion } from "framer-motion";
import resume from "../assets/resume/B Santhosh.Resume1.pdf";
function CTAButtons() {
  return (
   <div
  className="
    mt-12
    flex
    flex-col
    sm:flex-row
    items-stretch
    sm:items-center
    gap-4
    sm:gap-5
    w-full
  "
>

      <motion.a
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        href="#projects"
       className="
group
inline-flex
justify-center
items-center
gap-3
w-full
sm:w-auto
rounded-full
bg-[#6A2153]
px-9
py-4
font-medium
text-white
shadow-lg
transition-all
duration-300
hover:shadow-2xl
"
      >
        View Projects

        <HiArrowRight
          className="
          transition-transform
          duration-300
          group-hover:translate-x-2
          "
        />
      </motion.a>

      <motion.a
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.97 }}
        href={resume}
        target="_blank"
        rel="noopener noreferrer"
       className="
inline-flex
justify-center
items-center
w-full
sm:w-auto
rounded-full
border
border-[#D9D0C6]
bg-white
px-9
py-4
font-medium
text-[#171717]
transition-all
duration-300
hover:shadow-lg
hover:bg-[#FAF8F5]
"
      >
        Resume
      </motion.a>

    </div>
  );
}

export default CTAButtons;