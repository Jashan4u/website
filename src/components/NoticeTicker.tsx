import { motion } from 'motion/react';
import { Bell } from 'lucide-react';

export function NoticeTicker() {
  const notices = [
    "Admissions Open for B.A Session 2024-25. Last date to apply is 30th June.",
    "Internal Examination schedule for odd semesters has been successfully released.",
    "NSS Camp registrations are now open for first-year students.",
    "Important circular regarding Post Matric Scholarship Scheme uploaded in Downloads section.",
    "College will remain closed on account of public holiday on upcoming Monday."
  ];

  return (
    <div className="bg-blue-900 text-white py-2 flex items-center text-xs overflow-hidden shrink-0 z-20 sticky top-20">
      <div className="container mx-auto px-4 md:px-8 flex items-center h-full">
        <div className="flex-shrink-0 bg-amber-500 text-blue-950 px-2 py-0.5 rounded font-bold mr-4 animate-pulse uppercase whitespace-nowrap">
          Latest News
        </div>
        
        <div className="overflow-hidden relative w-full h-6 flex items-center text-white italic truncate text-sm">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{
              repeat: Infinity,
              duration: 35,
              ease: "linear",
            }}
            className="whitespace-nowrap flex space-x-12"
          >
            {notices.map((notice, index) => (
              <span key={index} className="inline-flex items-center">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></span>
                {notice}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
