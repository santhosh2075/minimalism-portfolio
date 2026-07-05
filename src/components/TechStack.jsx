import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
} from "@icons-pack/react-simple-icons";

import { motion } from "framer-motion";

const skills = [
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Express", icon: SiExpress },
  { name: "Tailwind CSS", icon: SiTailwindcss },
];

function TechStack() {
  return (
    <div className="mt-12 flex flex-wrap gap-3">
      {skills.map(({ name, icon: Icon }, index) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 + index * 0.08 }}
          whileHover={{ y: -4, scale: 1.03 }}
          className="flex items-center gap-3 rounded-full border border-[#DDD4CA] bg-white px-4 py-2 shadow-sm transition-all duration-300 hover:border-[#6A2153] hover:shadow-md"
        >
          <Icon size={18} />

          <span className="text-sm font-medium text-[#444]">
            {name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default TechStack;