import { motion } from "framer-motion";

export default function KPI({ title, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-slate-800/50 backdrop-blur-lg p-6 rounded-2xl border border-slate-700"
    >
      <h3 className="text-slate-400">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </motion.div>
  );
}