import { motion, type Variants } from 'framer-motion';

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

interface Props {
  eyebrow: string;
  name: string;
  role: string;
  headline: string;
}

export default function HeroReveal({ eyebrow, name, role, headline }: Props) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
      <motion.span variants={item} className="text-sm tracking-[0.2em] text-accent uppercase">
        {eyebrow}
      </motion.span>
      <motion.h1 variants={item} className="font-display text-balance text-6xl font-extrabold leading-[1.02] sm:text-7xl md:text-8xl">
        {name}
      </motion.h1>
      <motion.p variants={item} className="text-xl font-medium text-stone md:text-2xl">
        {role}
      </motion.p>
      <motion.p variants={item} className="text-gradient max-w-xl text-balance text-2xl font-bold md:text-3xl">
        {headline}
      </motion.p>
    </motion.div>
  );
}
