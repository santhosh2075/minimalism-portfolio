import { motion } from "framer-motion";
import {
  HiBuildingLibrary,
  HiCodeBracket,
  HiCube,
  HiAcademicCap,
} from "react-icons/hi2";

import journey from "../data/journey";

function Journey() {
  const icons = [
    <HiBuildingLibrary size={28} />,
    <HiCodeBracket size={28} />,
    <HiCube size={28} />,
    <HiAcademicCap size={28} />,
  ];

  return (
    <section
      id="journey"
      className="relative overflow-hidden py-24 lg:py-40"
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          top-20
          left-[-220px]
          w-[650px]
          h-[650px]
          rounded-full
          bg-[#F1E8FF]
          blur-[170px]
          opacity-50
          -z-10
        "
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 lg:mb-28"
        >
          <p className="uppercase tracking-[5px] text-[#6A2153] text-sm font-medium">
            My Journey
          </p>

          <h2
            className="
              mt-6
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-black
              leading-tight
            "
          >
            Every step shaped the
            <br />
            developer I am today.
          </h2>

          <p
            className="
              mt-8
              text-base
              sm:text-lg
              text-[#666]
              max-w-2xl
              mx-auto
              leading-8
              lg:leading-9
            "
          >
            From learning programming fundamentals to building
            full-stack applications, each milestone reflects my
            continuous growth as a developer.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Desktop Line */}

          <div
            className="
              hidden
              lg:block
              absolute
              left-1/2
              top-0
              h-full
              w-[3px]
              -translate-x-1/2
              rounded-full
              bg-gradient-to-b
              from-[#D8C8F2]
              via-[#E8DFF8]
              to-[#EFE8FB]
            "
          />

          {/* Mobile Line */}

          <div
            className="
              lg:hidden
              absolute
              left-4
              top-0
              h-full
              w-[3px]
              rounded-full
              bg-gradient-to-b
              from-[#D8C8F2]
              via-[#E8DFF8]
              to-[#EFE8FB]
            "
          />

          <div className="space-y-20 lg:space-y-36">

            {journey.map((item, index) => {

              const left = index % 2 === 0;

              return (

                <motion.div
                  key={item.year}
                  initial={{
                    opacity: 0,
                    x: left ? -60 : 60,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="
                    relative
                    grid
                    lg:grid-cols-2
                    gap-10
                    lg:gap-20
                    items-center
                  "
                >

                  {/* Mobile Timeline */}

                  <div className="lg:hidden flex gap-6">

                    <div
                      className="
                        flex
                        h-16
                        w-16
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-[#DCCEF3]
                        bg-white
                        text-[#6A2153]
                        shadow-[0_15px_40px_rgba(106,33,83,.10)]
                      "
                    >
                      {icons[index]}
                    </div>

                    <JourneyCard item={item} />

                  </div>

                  {/* Desktop Left */}

                  <div className={`${left ? "hidden lg:block relative pr-24" : "hidden lg:block"}`}>

                    {left && (
                      <>
                        <JourneyCard item={item} />

                        <div
                          className="
                            absolute
                            right-0
                            top-1/2
                            -translate-y-1/2
                            w-24
                            h-[3px]
                            bg-[#DCCEF3]
                          "
                        />
                      </>
                    )}

                  </div>

                  {/* Desktop Right */}

                  <div className={`${!left ? "hidden lg:block relative pl-24" : "hidden lg:block"}`}>

                    {!left && (
                      <>
                        <div
                          className="
                            absolute
                            left-0
                            top-1/2
                            -translate-y-1/2
                            w-24
                            h-[3px]
                            bg-[#DCCEF3]
                          "
                        />

                        <JourneyCard item={item} />
                      </>
                    )}

                  </div>

                  {/* Desktop Icon */}

                  <div
                    className="
                      hidden
                      lg:flex
                      absolute
                      left-1/2
                      top-1/2
                      -translate-x-1/2
                      -translate-y-1/2
                      w-24
                      h-24
                      rounded-full
                      bg-white/90
                      backdrop-blur-xl
                      border
                      border-[#DCCEF3]
                      shadow-[0_20px_50px_rgba(106,33,83,.12)]
                      items-center
                      justify-center
                      text-[#6A2153]
                      transition-all
                      duration-300
                      hover:scale-110
                    "
                  >
                    {icons[index]}
                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
}

function JourneyCard({ item }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="
        w-full
        rounded-[24px]
        lg:rounded-[30px]
        border
        border-[#E6DED5]
        bg-white
        p-6
        sm:p-8
        lg:p-10
        shadow-[0_20px_60px_rgba(0,0,0,.06)]
        hover:shadow-[0_35px_90px_rgba(106,33,83,.12)]
        transition-all
      "
    >
      <p
        className="
          text-[#6A2153]
          text-xs
          sm:text-sm
          font-semibold
          tracking-[3px]
          uppercase
        "
      >
        {item.year}
      </p>

      <h3
        className="
          mt-3
          text-2xl
          sm:text-3xl
          font-bold
        "
      >
        {item.title}
      </h3>

      <p
        className="
          mt-5
          text-[15px]
          sm:text-base
          text-[#666]
          leading-8
        "
      >
        {item.description}
      </p>
    </motion.div>
  );
}

export default Journey;