'use client';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function ScrollReveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      // 最初の状態（透明で、少し下にずれている）
      initial={{ opacity: 0, y: 30 }}
      // スクロールして画面に入った時の状態
      whileInView={{ opacity: 1, y: 0 }}
      // 一度きりではなく、スクロールするたびに動かしたい場合は false に
      viewport={{ once: true, margin: "-100px" }}
      // 動きの速さ・滑らかさ
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}