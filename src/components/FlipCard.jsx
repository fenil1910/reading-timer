import { motion } from "framer-motion";

export default function FlipCard({ value }) {
  return (
    <motion.div
      key={value}
      initial={{ rotateX: -90, opacity: 0 }}
      animate={{ rotateX: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative w-32 h-44 rounded-2xl overflow-hidden shadow-2xl"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-800 to-black" />

      <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-black z-20" />

      <div className="absolute inset-0 flex items-center justify-center text-8xl font-black tracking-wider text-white z-10">
        {value}
      </div>
    </motion.div>
  );
}