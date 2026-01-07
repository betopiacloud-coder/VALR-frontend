export default function SectionWrapper({ children, className = "" }) {
  return (
    <div
      className={`pt-20 md:pt-24 lg:pt-28 min-h-screen dark:bg-white ${className}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
    </div>
  );
}
