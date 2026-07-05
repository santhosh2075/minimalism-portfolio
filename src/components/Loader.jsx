import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const text = `Hello.

I'm Santhosh.

Full Stack Developer.

Building meaningful
digital experiences.

✓ Welcome`;

function Loader({ onFinish }) {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(text.slice(0, index + 1));
        setIndex((prev) => prev + 1);
      }, 45);

      return () => clearTimeout(timer);
    }

    const wait = setTimeout(() => {
      setFadeOut(true);
    }, 1200);

    return () => clearTimeout(wait);
  }, [index]);

  useEffect(() => {
    if (fadeOut) {
      const timer = setTimeout(() => {
        onFinish();
      }, 900);

      return () => clearTimeout(timer);
    }
  }, [fadeOut, onFinish]);

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          className="
            fixed
            inset-0
            z-[9999]
            flex
            items-center
            justify-center
            bg-black
            px-6
          "
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -40,
            transition: {
              duration: 0.9,
              ease: "easeInOut",
            },
          }}
        >
          <div
            className="
              w-full
              max-w-xl
              sm:max-w-2xl
              lg:max-w-3xl
            "
          >

            {/* Header */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8 sm:mb-10"
            >

              <p
                className="
                  uppercase
                  text-[10px]
                  sm:text-xs
                  tracking-[4px]
                  sm:tracking-[6px]
                  text-gray-500
                "
              >
                Workspace Boot
              </p>

              <div className="mt-3 h-px bg-zinc-800" />

            </motion.div>

            {/* Terminal Text */}

            <pre
              className="
                font-mono
                whitespace-pre-wrap
                text-[#F5F5F5]
                text-lg
                sm:text-2xl
                lg:text-3xl
                leading-relaxed
                sm:leading-loose
              "
            >
              {displayText}

              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8,
                }}
                className="
                  text-[#F4B183]
                  text-lg
                  sm:text-2xl
                  lg:text-3xl
                "
              >
                █
              </motion.span>

            </pre>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Loader;