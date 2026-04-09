// // "use client";
// // import { useRef } from "react";
// // import { motion, useMotionValue, useTransform } from "framer-motion";
// // import { MonthTheme } from "@/types";

// // interface Props {
// //   month: number;
// //   year: number;
// //   theme: MonthTheme;
// // }

// // // Unsplash placeholder images per month (free, no API key needed)
// // const HERO_IMAGES: Record<number, string> = {
// //   0:  "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&q=80",
// //   1:  "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=800&q=80",
// //   2:  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80",
// //   3:  "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=800&q=80",
// //   4:  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
// //   5:  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80",
// //   6:  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
// //   7:  "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=800&q=80",
// //   8:  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
// //   9:  "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80",
// //   10: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&q=80",
// //   11: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80",
// // };

// // export default function HeroImage({ month, theme }: Props) {
// //   const ref = useRef<HTMLDivElement>(null);
// //   const mouseX = useMotionValue(0);
// //   const mouseY = useMotionValue(0);
// //   const x = useTransform(mouseX, [-1, 1], [-12, 12]);
// //   const y = useTransform(mouseY, [-1, 1], [-8, 8]);

// //   function handleMouseMove(e: React.MouseEvent) {
// //     const rect = ref.current?.getBoundingClientRect();
// //     if (!rect) return;
// //     mouseX.set(((e.clientX - rect.left) / rect.width  - 0.5) * 2);
// //     mouseY.set(((e.clientY - rect.top)  / rect.height - 0.5) * 2);
// //   }

// //   function handleMouseLeave() {
// //     mouseX.set(0);
// //     mouseY.set(0);
// //   }

// //   return (
// //     <div
// //       ref={ref}
// //       onMouseMove={handleMouseMove}
// //       onMouseLeave={handleMouseLeave}
// //       style={{
// //         position: "relative",
// //         width: "100%",
// //         height: "100%",
// //         minHeight: 220,
// //         borderRadius: 20,
// //         overflow: "hidden",
// //         background: theme.accentLight,
// //       }}
// //     >
// //       {/* Parallax image */}
// //       <motion.img
// //         src={HERO_IMAGES[month]}
// //         alt={theme.heroAlt}
// //         style={{
// //           x, y,
// //           width: "calc(100% + 24px)",
// //           height: "calc(100% + 16px)",
// //           objectFit: "cover",
// //           position: "absolute",
// //           top: -8, left: -12,
// //           transition: "opacity 0.5s ease",
// //         }}
// //         draggable={false}
// //       />

// //       {/* Gradient overlay */}
// //       <div style={{
// //         position: "absolute", inset: 0,
// //         background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)",
// //       }} />

// //       {/* Season badge */}
// //       <div style={{
// //         position: "absolute",
// //         top: 14, left: 14,
// //         background: "rgba(255,255,255,0.18)",
// //         backdropFilter: "blur(8px)",
// //         border: "1px solid rgba(255,255,255,0.3)",
// //         borderRadius: 20,
// //         padding: "4px 12px",
// //         fontSize: 12,
// //         fontWeight: 500,
// //         color: "#fff",
// //         display: "flex",
// //         alignItems: "center",
// //         gap: 5,
// //       }}>
// //         <span>{theme.seasonEmoji}</span>
// //         <span>{theme.season}</span>
// //       </div>

// //       {/* Month label at bottom */}
// //       <div style={{
// //         position: "absolute",
// //         bottom: 14, left: 16, right: 16,
// //         color: "#fff",
// //         fontSize: 13,
// //         opacity: 0.85,
// //         fontFamily: "var(--font-dm-sans)",
// //       }}>
// //         {theme.heroAlt}
// //       </div>
// //     </div>
// //   );
// // }

// "use client";
// import { useRef } from "react";
// import { motion, useMotionValue, useTransform } from "framer-motion";
// import { MonthTheme } from "@/types";

// interface Props {
//   month: number;
//   year: number;
//   theme: MonthTheme;
// }

// // Unsplash placeholder images per month (free, no API key needed)
// const HERO_IMAGES: Record<number, string> = {
//   0:  "https://images.unsplash.com/photo-1580729337209-c842182abedf?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//   1:  "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=800&q=80",
//   2:  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80",
//   3:  "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=800&q=80",
//   4:  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
//   5:  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80",
//   6:  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
//   7:  "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=800&q=80",
//   8:  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
//   9:  "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80",
//   10: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&q=80",
//   11: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80",
// };

// export default function HeroImage({ month, theme }: Props) {
//   const ref = useRef<HTMLDivElement>(null);
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);
//   const x = useTransform(mouseX, [-1, 1], [-12, 12]);
//   const y = useTransform(mouseY, [-1, 1], [-8, 8]);

//   function handleMouseMove(e: React.MouseEvent) {
//     const rect = ref.current?.getBoundingClientRect();
//     if (!rect) return;
//     mouseX.set(((e.clientX - rect.left) / rect.width  - 0.5) * 2);
//     mouseY.set(((e.clientY - rect.top)  / rect.height - 0.5) * 2);
//   }

//   function handleMouseLeave() {
//     mouseX.set(0);
//     mouseY.set(0);
//   }

//   return (
//     <div
//       ref={ref}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       style={{
//         position: "relative",
//         width: "100%",
//         height: "100%",
//         minHeight: 220,
//         borderRadius: 0,        /* flush with card edges — no inner rounding */
//         overflow: "hidden",
//         background: theme.accentLight,
//       }}
//     >
//       {/* Parallax image */}
//       <motion.img
//         src={HERO_IMAGES[month]}
//         alt={theme.heroAlt}
//         style={{
//           x, y,
//           width: "calc(100% + 24px)",
//           height: "calc(100% + 16px)",
//           objectFit: "cover",
//           position: "absolute",
//           top: -8, left: -12,
//           transition: "opacity 0.5s ease",
//         }}
//         draggable={false}
//       />

//       {/* Gradient overlay — stronger at bottom for quote legibility */}
//       <div style={{
//         position: "absolute", inset: 0,
//         background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)",
//       }} />

//       {/* Season badge */}
//       <div style={{
//         position: "absolute",
//         top: 14, left: 14,
//         background: "rgba(255,255,255,0.18)",
//         backdropFilter: "blur(8px)",
//         border: "1px solid rgba(255,255,255,0.3)",
//         borderRadius: 20,
//         padding: "4px 12px",
//         fontSize: 12,
//         fontWeight: 500,
//         color: "#fff",
//         display: "flex",
//         alignItems: "center",
//         gap: 5,
//       }}>
//         <span>{theme.seasonEmoji}</span>
//         <span>{theme.season}</span>
//       </div>

//       {/* Quote + month label at bottom */}
//       <div style={{
//         position: "absolute",
//         bottom: 0, left: 0, right: 0,
//         padding: "20px 18px 18px",
//         display: "flex",
//         flexDirection: "column",
//         gap: 6,
//       }}>
//         {/* Quote text */}
//         {theme.quote && (
//           <p style={{
//             margin: 0,
//             fontFamily: "var(--font-cormorant)",
//             fontSize: 14,
//             fontStyle: "italic",
//             fontWeight: 500,
//             color: "rgba(255,255,255,0.95)",
//             lineHeight: 1.5,
//             textShadow: "0 1px 4px rgba(0,0,0,0.5)",
//           }}>
//             &ldquo;{theme.quote}&rdquo;
//           </p>
//         )}

//         {/* Author */}
//         {theme.quoteAuthor && (
//           <p style={{
//             margin: 0,
//             fontFamily: "var(--font-dm-sans)",
//             fontSize: 11,
//             fontWeight: 500,
//             color: "rgba(255,255,255,0.7)",
//             letterSpacing: "0.05em",
//             textTransform: "uppercase",
//           }}>
//             — {theme.quoteAuthor}
//           </p>
//         )}

//         {/* Month label */}
//         <p style={{
//           margin: 0,
//           color: "rgba(255,255,255,0.55)",
//           fontSize: 11,
//           fontFamily: "var(--font-dm-sans)",
//           marginTop: 2,
//         }}>
//           {theme.heroAlt}
//         </p>
//       </div>
//     </div>
//   );
// }

"use client";
import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { MonthTheme } from "@/types";

interface Props {
  month: number;
  year: number;
  theme: MonthTheme;
}

// Unsplash placeholder images per month (free, no API key needed)
const HERO_IMAGES: Record<number, string> = {
  0:  "https://images.unsplash.com/photo-1580729337209-c842182abedf?q=80&w=1974&auto=format&fit=crop",
  1:  "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=800&q=80",
  2:  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80",
  3:  "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=800&q=80",
  4:  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
  5:  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80",
  6:  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
  7:  "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=800&q=80",
  8:  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  9:  "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80",
  10: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&q=80",
  11: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80",
};

export default function HeroImage({ month, theme }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useTransform(mouseX, [-1, 1], [-12, 12]);
  const y = useTransform(mouseY, [-1, 1], [-8, 8]);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(((e.clientX - rect.left) / rect.width  - 0.5) * 2);
    mouseY.set(((e.clientY - rect.top)  / rect.height - 0.5) * 2);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 220,
        borderRadius: 0,       
        overflow: "hidden",
        background: theme.accentLight,
      }}
    >
      {/* Parallax image */}
      <motion.img
        src={HERO_IMAGES[month]}
        alt={theme.heroAlt}
        style={{
          x, y,
          width: "calc(100% + 24px)",
          height: "calc(100% + 16px)",
          objectFit: "cover",
          position: "absolute",
          top: -8, left: -1,
          transition: "opacity 0.5s ease",
        }}
        draggable={false}
      />

      {/* Gradient overlay — stronger at bottom for quote legibility */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)",
      }} />

      {/* Season badge */}
      <div style={{
        position: "absolute",
        top: 14, left: 14,
        background: "rgba(255,255,255,0.18)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.3)",
        borderRadius: 20,
        padding: "4px 12px",
        fontSize: 12,
        fontWeight: 500,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        gap: 5,
      }}>
        <span>{theme.seasonEmoji}</span>
        <span>{theme.season}</span>
      </div>

      {/* Quote + month label at bottom */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        padding: "20px 18px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}>
        {/* Quote text */}
        {theme.quote && (
          <p style={{
            margin: 0,
            fontFamily: "var(--font-cormorant)",
            fontSize: 14,
            fontStyle: "italic",
            fontWeight: 500,
            color: "rgba(255,255,255,0.95)",
            lineHeight: 1.5,
            textShadow: "0 1px 4px rgba(0,0,0,0.5)",
          }}>
            &ldquo;{theme.quote}&rdquo;
          </p>
        )}

        {/* Author */}
        {theme.quoteAuthor && (
          <p style={{
            margin: 0,
            fontFamily: "var(--font-dm-sans)",
            fontSize: 11,
            fontWeight: 500,
            color: "rgba(255,255,255,0.7)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}>
            — {theme.quoteAuthor}
          </p>
        )}

        {/* Month label */}
        <p style={{
          margin: 0,
          color: "rgba(255,255,255,0.55)",
          fontSize: 11,
          fontFamily: "var(--font-dm-sans)",
          marginTop: 2,
        }}>
          {theme.heroAlt}
        </p>
      </div>
    </div>
  );
}
