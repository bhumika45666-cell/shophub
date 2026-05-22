export default function GlassCard({ children, className = "", glow = false, ...props }) {
  return (
    <div
      className={`glass rounded-2xl ${glow ? "animate-glow" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
