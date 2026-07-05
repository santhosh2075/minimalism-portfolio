import { motion } from "framer-motion";
import {
  HiArrowUpRight,
  HiCheckBadge,
} from "react-icons/hi2";

import ContactCard from "./ContactCard";
import contact from "../data/contact";
import resume from "../assets/resume/B Santhosh.Resume1.pdf";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 lg:py-48"
    >
      {/* Floating Glow */}

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[-180px]
          top-24
          w-[700px]
          h-[700px]
          rounded-full
          bg-[#F2E9FF]
          blur-[180px]
          opacity-60
          -z-10
        "
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div
          className="
            grid
            lg:grid-cols-2
            gap-16
            lg:gap-32
            items-center
          "
        >

          {/* LEFT */}

          <div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="
                uppercase
                tracking-[5px]
                text-[#6A2153]
                text-sm
                font-semibold
              "
            >
              CONTACT
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: .15 }}
              viewport={{ once: true }}
              className="
                mt-6
                text-4xl
                sm:text-5xl
                xl:text-6xl
                font-black
                leading-tight
              "
            >
              Let's Build Something
              <br />
              Meaningful Together.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: .3 }}
              viewport={{ once: true }}
              className="
                mt-8
                lg:mt-12
                text-base
                sm:text-lg
                leading-8
                lg:leading-9
                text-[#666]
                max-w-xl
              "
            >
              I'm currently preparing for my Master of Computer
              Applications (MCA) while continuing to build modern
              full-stack web applications.

              <br /><br />

              Whether you have a project idea,
              collaboration,
              internship,
              or simply want to connect,
              I'd love to hear from you.
            </motion.p>

            <div className="mt-12 lg:mt-20 space-y-6 lg:space-y-8">

              {contact.map((item, index) => (

                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * .1,
                  }}
                  viewport={{ once: true }}
                >
                  <ContactCard item={item} />
                </motion.div>

              ))}

            </div>

          </div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: .7,
            }}
            className="
              rounded-[28px]
              lg:rounded-[36px]
              border
              border-[#E6DED5]
              bg-white/70
              backdrop-blur-xl
              p-8
              sm:p-10
              lg:p-12
              shadow-[0_25px_70px_rgba(0,0,0,.06)]
            "
          >

            <h3
              className="
                text-3xl
                sm:text-4xl
                font-black
              "
            >
              Start a Conversation
            </h3>

            <p
              className="
                mt-6
                lg:mt-8
                text-base
                sm:text-lg
                leading-8
                lg:leading-9
                text-[#666]
              "
            >
              Every meaningful project starts with a conversation.

              <br /><br />

              I'm always happy to discuss ideas,
              collaborations,
              internships,
              learning opportunities,
              or simply connect with fellow developers.
            </p>

            <div
              className="
                mt-10
                lg:mt-12
                flex
                flex-col
                sm:flex-row
                gap-4
                sm:gap-5
              "
            >

              <motion.a
                whileHover={{
                  y: -4,
                  scale: 1.03,
                }}
                href="mailto:santhosh20752005b@gmail.com"
                className="
                  flex
                  justify-center
                  items-center
                  gap-3
                  w-full
                  sm:w-auto
                  rounded-full
                  bg-[#6A2153]
                  text-white
                  px-8
                  py-4
                  shadow-lg
                "
              >
                Say Hello

                <HiArrowUpRight />
              </motion.a>

              <motion.a
                whileHover={{
                  y: -4,
                }}
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  justify-center
                  items-center
                  w-full
                  sm:w-auto
                  rounded-full
                  border
                  border-[#DDD]
                  px-8
                  py-4
                  hover:bg-white
                  transition
                "
              >
                Download Resume
              </motion.a>

            </div>

            <motion.div

              animate={{
                scale: [1, 1.04, 1],
              }}

              transition={{
                repeat: Infinity,
                duration: 3,
              }}

              className="
                mt-12
                lg:mt-20
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-[#F5EFFC]
                px-6
                py-3
              "
            >

              <HiCheckBadge className="text-green-600 text-xl" />

              <span className="font-medium">
                Preparing for MCA
              </span>

            </motion.div>

            <p
              className="
                mt-10
                lg:mt-16
                italic
                text-[#777]
                leading-8
              "
            >
              "Building meaningful digital experiences,
              one project at a time."
            </p>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Contact;