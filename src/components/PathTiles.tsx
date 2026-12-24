"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { PathCover } from "@/components/PathArt";
import type { CareerPath } from "@/data/paths";

const EASE = [0.22, 1, 0.36, 1] as const;

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 22, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

const MotionLink = motion.create(Link);

export function CorePathGrid({ paths }: { paths: CareerPath[] }) {
  return (
    <motion.div
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      {paths.map((path) => (
        <motion.div key={path.slug} variants={item}>
          <MotionLink
            href={`/roadmap/${path.slug}`}
            className="group tile-card block p-2.5"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            <div className="overflow-hidden rounded-[20px]">
              <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                <PathCover path={path} />
              </div>
            </div>
            <h3 className="mt-2.5 px-1 font-heading text-sm font-bold sm:text-base">
              {path.name}
            </h3>
            <p className="px-1 pb-1 text-xs font-medium text-muted">
              {path.tagline}
            </p>
          </MotionLink>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function GemRow({
  paths,
  wrap = false,
}: {
  paths: CareerPath[];
  wrap?: boolean;
}) {
  return (
    <motion.div
      className={
        wrap
          ? "grid grid-cols-2 gap-3 sm:grid-cols-3"
          : "hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
      }
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      {paths.map((path) => (
        <motion.div
          key={path.slug}
          variants={item}
          className={
            wrap ? "" : "w-[132px] shrink-0 snap-start sm:w-[150px] lg:w-auto"
          }
        >
          <MotionLink
            href={`/roadmap/${path.slug}`}
            className="block"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            <PathCover
              path={path}
              className="shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]"
            />
            <h3 className="mt-2 text-sm font-bold leading-tight">
              {path.name}
            </h3>
          </MotionLink>
        </motion.div>
      ))}
    </motion.div>
  );
}
