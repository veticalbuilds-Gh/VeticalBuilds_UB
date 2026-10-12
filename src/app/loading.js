"use client";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '60vh', 
      gap: '20px' 
    }}>
      <motion.div 
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 0.8, direction: "alternate" }}
        style={{ 
          width: '50px', 
          height: '50px', 
          borderRadius: '50%', 
          border: '3px solid rgba(14, 122, 116, 0.2)', 
          borderTopColor: '#0E7A74', 
          animation: 'spin 1s linear infinite' 
        }}
      />
      <p style={{ 
        fontFamily: 'var(--font-michroma), sans-serif', 
        color: '#0E7A74', 
        letterSpacing: '2px', 
        fontSize: '0.9rem', 
        textTransform: 'uppercase' 
      }}>
        Loading...
      </p>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
}
