import { motion } from "framer-motion";
import {
  HiArrowTopRightOnSquare,
  HiCodeBracket,
  HiCheck,
} from "react-icons/hi2";

import BrowserMockup from "./BrowserMockup";
import project from "../data/project";

function FeaturedProject() {
  return (
    <section
  id="projects"
  className="
    relative
    overflow-hidden
    py-24
    lg:py-36
  "
>
      {/* Soft Green Background */}

      <div
        className="
        absolute
        top-0
        right-[-220px]
        w-[650px]
        h-[650px]
        rounded-full
        bg-[#E8F5EC]
        blur-[170px]
        opacity-70
        -z-10
      "
      />

      <div
  className="
    max-w-[1500px]
    mx-auto
    px-6
    lg:px-16
  "
>

  
      {/* Section Heading */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: .6 }}
        className="mb-20"
      >
        <p className="uppercase tracking-[5px] text-[#541943] text-sm font-medium">
          Featured Project
        </p>

        <h2
  className="
    mt-4
    text-4xl
    sm:text-5xl
    font-black
    leading-tight
  "
>
          Building solutions that solve
          <br />
          real-world problems.
        </h2>
      </motion.div>

      {/* Content */}

      <div
  className="
    grid
    lg:grid-cols-[0.9fr_1.1fr]
    gap-14
    lg:gap-20
    items-center
  "
>

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
        >
          <span className="text-[#541943] font-semibold">
            {project.number}
          </span>

        <h3
  className="
    mt-4
    text-4xl
    sm:text-5xl
    lg:text-6xl
    font-black
    leading-tight
  "
>
            {project.title}
          </h3>

          <p className="mt-4 text-xl text-[#21664D] font-semibold">
            {project.tagline}
          </p>

          <p
  className="
    mt-8
    text-base
    sm:text-lg
    leading-8
    lg:leading-9
    text-gray-600
  "
>
            {project.description}
          </p>

          {/* Features */}

          <div className="mt-10 space-y-4">

            {project.features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <HiCheck className="text-green-600 text-xl" />

                <span>{item}</span>
              </div>
            ))}

          </div>

          {/* Tech */}

          <div className="mt-12 flex flex-wrap gap-3">

            {project.tech.map((tech) => (
              <span
                key={tech}
                className="
                px-5
                py-2
                rounded-full
                bg-white
                border
                border-[#E4DDD3]
                shadow-sm
              "
              >
                {tech}
              </span>
            ))}

          </div>

          {/* Buttons */}

         <div
  className="
    mt-12
    flex
    flex-col
    sm:flex-row
    gap-4
    sm:gap-5
  "
>

            <a
  href={project.demo}
  className="
    flex
    items-center
    justify-center
    gap-2
    w-full
    sm:w-auto
    rounded-full
    bg-[#541943]
    text-white
    px-6
    py-3
    hover:scale-105
    transition
  "
>
              Live Demo

              <HiArrowTopRightOnSquare />
            </a>

            <a
              href={project.github}
              className="
flex
items-center
justify-center
gap-2
w-full
sm:w-auto
rounded-full
              border
              border-[#DDD]
              px-6
              py-3
              hover:bg-white
              transition
            "
            >
              GitHub

              <HiCodeBracket />
            </a>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >
          <BrowserMockup />
        </motion.div>

      </div>
</div>
    </section>
  );
}

export default FeaturedProject;