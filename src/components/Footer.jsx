import { motion } from "framer-motion";
import {
  HiEnvelope,
} from "react-icons/hi2";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        py-20
        lg:py-32
      "
    >
      {/* Floating Background Glow */}

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-0
          w-[700px]
          h-[400px]
          rounded-full
          bg-[#F2E9FF]
          blur-[180px]
          opacity-60
          -z-10
        "
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Divider */}

        <div className="border-t border-[#E6DED5] pt-16 lg:pt-20">

          {/* Logo */}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="
              text-center
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-black
              tracking-tight
            "
          >
            Santhosh
            <span className="text-[#6A2153]">.</span>
          </motion.h2>

          {/* Tagline */}

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .2 }}
            viewport={{ once: true }}
            className="
              mt-8
              max-w-2xl
              mx-auto
              text-center
              text-base
              sm:text-lg
              leading-8
              lg:leading-9
              text-[#666]
            "
          >
            Building meaningful digital experiences
            through clean code, thoughtful design,
            and continuous learning.
          </motion.p>

<p
  className="
    mt-10
    text-center
    text-sm
    uppercase
    tracking-[5px]
    text-[#8A7E75]
  "
>
  Let's stay connected
</p>

          {/* Social Links */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .35 }}
            viewport={{ once: true }}
            className="
              mt-14
              lg:mt-16
              flex
              flex-col
              sm:flex-row
              justify-center
              items-center
              gap-6
              sm:gap-10
            "
          >

            <FooterLink
              icon={<FaGithub />}
              title="GitHub"
              href="https://github.com/santhosh2075"
            />

            <FooterLink
              icon={<FaLinkedin />}
              title="LinkedIn"
              href="https://www.linkedin.com/in/santhosh2075/"
            />

            <FooterLink
              icon={<HiEnvelope />}
              title="Email"
              href="mailto:santhosh20752005b@gmail.com"
            />

          </motion.div>

          {/* Tech */}

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .45 }}
            viewport={{ once: true }}
            className="
              mt-20
              text-center
              text-[#888]
              text-sm
              sm:text-base
            "
          >
            Crafted with React • Tailwind CSS • Framer Motion
          </motion.p>

          {/* Copyright */}

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .55 }}
            viewport={{ once: true }}
            className="
              mt-6
              text-center
              text-sm
              text-[#999]
            "
          >
            © 2026 Santhosh. All rights reserved.
          </motion.p>

        </div>

      </div>

    </footer>
  );
}

function FooterLink({ icon, title, href }) {
  return (
    <motion.a
      whileHover={{
        y: -4,
        x: 2,
      }}
      transition={{
        duration: .25,
      }}
      href={href}
      target={href.startsWith("http") ? "_blank" : "_self"}
      rel="noreferrer"
      className="
        group
        inline-flex
        items-center
        gap-3
        text-[#555]
        hover:text-[#6A2153]
        transition-all
        duration-300
      "
    >
      <span
        className="
          text-xl
          transition-transform
          duration-300
          group-hover:rotate-6
        "
      >
        {icon}
      </span>

      <span className="font-medium">
        {title}
      </span>
    </motion.a>
  );
}

export default Footer;