import { motion } from "framer-motion";
import CTAButtons from "./CTAButtons";
import TechStack from "./TechStack";

function HeroContent() {
  return (
   <div
  className="
    relative
    flex
    flex-col
    justify-center
    max-w-xl
    min-h-[620px]
    lg:min-h-[700px]
  "
>

      {/* Decorative Letter */}
      

      {/* Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
        relative
        inline-flex
        w-fit
        items-center
        gap-3
        rounded-full
        border
        border-[#E4DDD3]
        bg-white
        px-5
        py-2
        shadow-sm
        "
      >
        <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>

        <span className="text-sm font-medium text-[#55545A]">
          Preparing for MCA
        </span>
      </motion.div>

      {/* Greeting */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="
relative
mt-10
lg:mt-14
uppercase
tracking-[6px]
lg:tracking-[10px]
text-[14px]
lg:text-[18px]
font-medium
text-[#6A2153]
"
      >
        Hello, I'm
      </motion.p>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="
relative
mt-4
text-[52px]
sm:text-[60px]
lg:text-[86px]
font-black
leading-[0.95]
tracking-[-2px]
lg:tracking-[-3px]
text-[#171717]
"
      >
        Santhosh B.
      </motion.h1>

      {/* Title */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="
        relative
        mt-10
        uppercase
       text-[15px]
lg:text-[20px]
tracking-[4px]
lg:tracking-[8px] 
        font-semibold
        text-[#21664D]
        "
      >
        Full Stack Developer
      </motion.p>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="
relative
mt-8
max-w-[620px]
text-[17px]
sm:text-[18px]
lg:text-[22px]
leading-8
lg:leading-10
text-[#55545A]
"
      >
        I build modern, scalable web applications with clean architecture,
        thoughtful UI design, and seamless user experiences that solve
        real-world problems.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <CTAButtons />
      </motion.div>

      {/* Tech Stack */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <TechStack />
      </motion.div>

    </div>
  );
}

export default HeroContent;