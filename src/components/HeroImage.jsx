import { HiMapPin } from "react-icons/hi2";
import { motion } from "framer-motion";
import profile from "../assets/Profile.png";

function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      whileHover={{
        rotateX: 4,
        rotateY: -4,
        scale: 1.02,
      }}
      className="flex justify-center perspective-[1200px]"
    >
      <div
        className="
          relative
          w-full
          max-w-[290px]
          sm:max-w-[340px]
          lg:max-w-[360px]
          mx-auto
          mt-6
          lg:mt-0
        "
      >
        {/* Background Card */}

        <div
          className="
            absolute
            top-4
            left-4
            w-full
            h-full
            rounded-[28px]
            lg:rounded-[32px]
            bg-[#F2ECFA]
          "
        />

        {/* Main Card */}

        <div
          className="
            group
            relative
            overflow-hidden
            rounded-[28px]
            lg:rounded-[32px]
            bg-white
            border
            border-[#E4DDD3]
            shadow-[0_30px_70px_rgba(35,25,45,.12)]
          "
        >
          {/* Image */}

          <div
            className="
              relative
              h-[390px]
              sm:h-[430px]
              lg:h-[470px]
              overflow-hidden
            "
          >
            <img
              src={profile}
              alt="Santhosh B."
              className="
                w-full
                h-full
                object-cover
                object-top
                scale-[1.18]
                transition-all
                duration-700
                group-hover:scale-[1.23]
              "
            />

            {/* Status Badge */}

            <div
              className="
                absolute
                top-4
                right-4
                bg-white/90
                backdrop-blur-md
                rounded-full
                px-3
                py-2
                sm:px-4
                flex
                items-center
                gap-2
                shadow-lg
              "
            >
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>

              <span
                className="
                  text-[11px]
                  sm:text-sm
                  font-medium
                "
              >
                MCA Aspirant
              </span>
            </div>
          </div>

          {/* Footer */}

          <div
            className="
              px-6
              py-6
              lg:px-8
              lg:py-7
            "
          >
            <h2
              className="
                text-[26px]
                sm:text-[30px]
                lg:text-[32px]
                font-bold
                tracking-tight
              "
            >
              Santhosh B.
            </h2>

            <p
              className="
                mt-1
                text-[15px]
                text-[#666]
              "
            >
              Full Stack Developer
            </p>

            <div
              className="
                mt-6
                flex
                flex-col
                gap-3
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-[15px]
                  text-[#666]
                "
              >
                <HiMapPin />

                <span>Karnataka, India</span>
              </div>

              <span
                className="
                  text-[#541943]
                  font-medium
                  text-[15px]
                "
              >
                Preparing for MCA
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default HeroImage;