import { motion } from "framer-motion";

export default function AuthGuard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
}
