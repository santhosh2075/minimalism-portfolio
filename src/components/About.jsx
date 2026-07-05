import { motion } from "framer-motion";
import {
  HiCodeBracket,
  HiAcademicCap,
  HiRocketLaunch,
  HiSparkles,
} from "react-icons/hi2";

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 lg:py-36"
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          left-[-220px]
          bottom-0
          w-[600px]
          h-[600px]
          rounded-full
          bg-[#FFF3E8]
          blur-[180px]
          opacity-70
          -z-10
        "
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">

        <div
          className="
            grid
            lg:grid-cols-2
            gap-16
            lg:gap-20
            items-center
          "
        >

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <p className="uppercase tracking-[5px] text-[#541943] text-sm font-medium">
              ABOUT ME
            </p>

            <h2
              className="
                mt-6
                text-4xl
                sm:text-5xl
                lg:text-5xl
                font-black
                leading-tight
              "
            >
              Building modern web experiences with passion.
            </h2>

            <p
              className="
                mt-8
                text-base
                sm:text-lg
                leading-8
                lg:leading-9
                text-[#55545A]
              "
            >
              I'm Santhosh, a passionate Full Stack Developer dedicated to
              building modern, scalable, and user-focused web applications.
              As a BCA graduate preparing for MCA, I'm continuously expanding
              my technical skills by developing real-world projects and
              exploring new technologies that create meaningful digital
              experiences.
            </p>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="
              bg-white
              rounded-[24px]
              lg:rounded-[32px]
              border
              border-[#E7DED5]
              p-6
              sm:p-8
              lg:p-10
              shadow-[0_20px_60px_rgba(0,0,0,.06)]
              lg:shadow-[0_30px_70px_rgba(0,0,0,.08)]
            "
          >

            <div className="grid grid-cols-2 gap-5 sm:gap-8">

              <Stat
                icon={<HiCodeBracket />}
                value="1+"
                title="Years Learning"
              />

              <Stat
                icon={<HiRocketLaunch />}
                value="5+"
                title="Technologies"
              />

              <Stat
                icon={<HiSparkles />}
                value="1"
                title="Featured Project"
              />

              <Stat
                icon={<HiAcademicCap />}
                value="BCA"
                title="Graduate"
              />

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

function Stat({ icon, value, title }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.03,
      }}
      transition={{ duration: .25 }}
      className="
        rounded-2xl
        bg-[#FAF8F5]
        p-5
        sm:p-6
      "
    >

      <div
        className="
          text-2xl
          sm:text-3xl
          text-[#541943]
        "
      >
        {icon}
      </div>

      <h3
        className="
          mt-4
          text-3xl
          sm:text-4xl
          font-black
        "
      >
        {value}
      </h3>

      <p
        className="
          mt-2
          text-sm
          sm:text-base
          text-gray-500
        "
      >
        {title}
      </p>

    </motion.div>
  );
}

export default About;