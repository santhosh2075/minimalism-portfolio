import { motion } from "framer-motion";
import {
  HiEnvelope,
  HiMapPin,
} from "react-icons/hi2";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function ContactCard({ item }) {

  const getIcon = () => {
    switch (item.icon) {

      case "email":
        return <HiEnvelope size={26} />;

      case "linkedin":
        return <FaLinkedin size={26} />;

      case "github":
        return <FaGithub size={26} />;

      case "location":
        return <HiMapPin size={26} />;

      default:
        return null;
    }
  };

  return (
    <motion.a
      href={item.link}
      target={item.link.startsWith("http") ? "_blank" : "_self"}
      rel="noreferrer"

      whileHover={{
        y: -8,
        scale: 1.02,
      }}

      transition={{
        duration: .28,
      }}

      className="
        group
        flex
        items-center
        gap-4
        sm:gap-5
        rounded-[24px]
        lg:rounded-[28px]
        border
        border-[#E6DED5]
        bg-white/70
        backdrop-blur-xl
        p-5
        sm:p-6
        lg:p-7
        shadow-[0_18px_45px_rgba(0,0,0,.05)]
        hover:shadow-[0_28px_70px_rgba(0,0,0,.08)]
        hover:border-[#D8C8F2]
        transition-all
      "
    >

      {/* Icon */}

      <motion.div

        whileHover={{
          rotate: 8,
          scale: 1.08,
        }}

        transition={{
          duration: .25,
        }}

        className="
          flex
          h-14
          w-14
          sm:h-16
          sm:w-16
          shrink-0
          items-center
          justify-center
          rounded-2xl
          bg-[#F3ECFA]
          text-[#6A2153]
        "
      >
        {getIcon()}
      </motion.div>

      {/* Content */}

      <div className="min-w-0">

        <p
          className="
            text-xs
            sm:text-sm
            uppercase
            tracking-[3px]
            text-[#8A7E75]
          "
        >
          {item.title}
        </p>

        <h3
          className="
            mt-2
            text-base
            sm:text-lg
            font-semibold
            break-words
            text-[#171717]
          "
        >
          {item.value}
        </h3>

      </div>

    </motion.a>
  );
}

export default ContactCard;