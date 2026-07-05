import { motion } from "framer-motion";
import screenshot from "../assets/projects/annasetu.png";

function BrowserMockup() {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.35 }}
      className="
        w-full
        max-w-[360px]
        sm:max-w-[520px]
        lg:max-w-[920px]
        mx-auto
      "
    >
      <div
        className="
          overflow-hidden
          rounded-2xl
          lg:rounded-3xl
          bg-white
          border
          border-[#E4DDD3]
          shadow-[0_20px_60px_rgba(0,0,0,.10)]
          lg:shadow-[0_50px_120px_rgba(0,0,0,.15)]
        "
      >
        {/* Browser Top */}

        <div
          className="
            h-12
            lg:h-14
            flex
            items-center
            justify-between
            px-4
            lg:px-5
            border-b
            border-[#EEE7DE]
            bg-[#FBF8F4]
          "
        >
          <div className="flex gap-2">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400" />
          </div>

          <span
            className="
              text-xs
              sm:text-sm
              lg:text-base
              text-gray-500
              truncate
            "
          >
            annasetu.app
          </span>

          <div className="w-8" />
        </div>

        {/* Screenshot */}

        <div className="overflow-hidden bg-white">

          <motion.img
            src={screenshot}
            alt="AnnaSetu Project Screenshot"
            initial={{ y: 0 }}
            whileHover={{
              y: "-45%",
            }}
            transition={{
              duration: 8,
              ease: "linear",
            }}
            className="
              block
              w-full
              h-auto
              object-cover
            "
          />

        </div>

      </div>
    </motion.div>
  );
}

export default BrowserMockup;