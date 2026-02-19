"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";

// ✨ Pavan's Signature Awwmotion Component ✨
export default function FadeUpText({ 
  text, 
  highlight = false 
}: { 
  text: string; 
  highlight?: boolean 
}) {
  
  // Custom console log to prove the CLI pulled YOUR exact file
  useEffect(() => {
    console.log("🌊 Pavan's Awwmotion Component Loaded!");
  }, []);

  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)", // Awwwards style blur reveal
      transition: { type: "spring", damping: 14, stiffness: 100 },
    },
    hidden: {
      opacity: 0,
      y: 40, // Increased drop distance for dramatic effect
      filter: "blur(10px)",
      transition: { type: "spring", damping: 14, stiffness: 100 },
    },
  };

  // Pavan's custom highlight styling
  const highlightStyles: React.CSSProperties = highlight ? {
    color: "transparent",
    backgroundImage: "linear-gradient(90deg, #ff00cc, #3333ff)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
  } : {};

  return (
    <motion.div
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          style={{ 
            marginRight: "0.25em", 
            display: "inline-block",
            ...highlightStyles 
          }}
          key={index}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
