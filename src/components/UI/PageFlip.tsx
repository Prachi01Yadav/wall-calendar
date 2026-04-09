// "use client";
// import { motion, AnimatePresence } from "framer-motion";
// import { ReactNode } from "react";

// interface Props {
//   children: ReactNode;
//   monthKey: string; 
// }

// export default function PageFlip({ children, monthKey }: Props) {
//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={monthKey}
//         initial={{ rotateY: 90, opacity: 0, transformOrigin: "left center" }}
//         animate={{ rotateY: 0,  opacity: 1, transformOrigin: "left center" }}
//         exit={{    rotateY: -90, opacity: 0, transformOrigin: "left center" }}
//         transition={{ duration: 0.35, ease: "easeInOut" }}
//         style={{ perspective: 1200 }}
//       >
//         {children}
//       </motion.div>
//     </AnimatePresence>
//   );
// }
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  monthKey: string;
  fullHeight?: boolean;
}

export default function PageFlip({ children, monthKey, fullHeight }: Props) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={monthKey}
        initial={{ rotateY: 90, opacity: 0, transformOrigin: "left center" }}
        animate={{ rotateY: 0,  opacity: 1, transformOrigin: "left center" }}
        exit={{    rotateY: -90, opacity: 0, transformOrigin: "left center" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{
          perspective: 1200,
          width: "100%",
          height: fullHeight ? "100%" : undefined,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
